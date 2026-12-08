---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Replace @cloudflare/sandbox 0.12 runCode(), code contexts, and runCodeStream() with an IPython kernel for Python and a Dynamic Worker for JavaScript.
title: Replace the code interpreter
image: https://developers.cloudflare.com/sandbox/sdk/migrate/code-interpreter/og.png?v=93bda7a31bc337fe
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/sandbox/llms.txt
> Use this file to discover all available pages before exploring further.

# Replace the code interpreter

In Sandbox SDK 0.12, `runCode()` ran Python, JavaScript, and TypeScript in an interpreter process for each code context, and variables stayed defined between calls. 1.0 has no interpreter. This page runs Python in an IPython kernel that your Durable Object starts, with the results that 0.12 returned, and runs JavaScript in a Dynamic Worker.

## Before you start

Your 1.0 class replaces the 0.12 `Sandbox` class, and has the `container` getter, the `ensureRunning()` and `startContainer()` methods, and the `ENV` constant from [Replace the Sandbox class](https://developers.cloudflare.com/sandbox/sdk/migrate/replace-the-sandbox-class/). To keep variables between calls, `src/index.ts` also needs the scripts and functions from step 1 of [Run a server in the background](https://developers.cloudflare.com/sandbox/commands/run-a-server-in-the-background/#run-a-server).

A `runCode()` call without a `context` used a default context for its language, so plain calls in one sandbox shared variables:

*src/index.ts (0.12)ts*

```ts
const sandbox = getSandbox(env.Sandbox, "ada");
await sandbox.runCode("sales = [120, 95]");
const execution = await sandbox.runCode("sum(sales)");
```

If your code relies on this, or on contexts that you create, follow [Keep Python variables between calls](#keep-python-variables-between-calls). If the code in each call stands alone, start a new `python3` process for each call, as in [Run Python code](https://developers.cloudflare.com/sandbox/commands/run-python-code/). The other 0.12 methods have their own sections:

| 0.12 | Section |
| --- | --- |
| `runCode()` with `language: "javascript"` or `"typescript"` | [Run JavaScript in a Dynamic Worker](#run-javascript-in-a-dynamic-worker) |
| `runCodeStream()`, `onStdout`, `onStderr`, `onResult` | [Replace streaming output](#replace-streaming-output) |

## Keep Python variables between calls

A kernel is a Python process that runs the code of each call with IPython, and keeps its variables until it exits. Your Durable Object starts one kernel for each context, on its own port.

1. Add IPython and the packages the code imports to your `Dockerfile`, and copy in the kernel script:

   *Dockerfiledockerfile*



   ```dockerfile
   FROM node:24-trixie-slim

   RUN apt-get update \
   	&& apt-get install -y --no-install-recommends \
   		ca-certificates git python3 \
   		python3-ipython python3-matplotlib \
   		python3-numpy python3-pandas \
   	&& rm -rf /var/lib/apt/lists/*

   COPY --from=docker.io/cloudflare/sandbox:1.0.1 /usr/local/bin/sandbox-shim /usr/local/bin/sandbox-shim

   WORKDIR /workspace
   COPY kernel.py /opt/kernel.py
   CMD ["sleep", "infinity"]
   ```

   The 0.12 `python` image included IPython, matplotlib, NumPy, and pandas. Debian packages install them without `pip`.
2. Create `kernel.py` next to your `Dockerfile`:

   *kernel.pypython*



   ```python
   import base64
   import io
   import json
   import os
   import signal
   import sys
   import traceback
   from http.server import BaseHTTPRequestHandler
   from socketserver import TCPServer

   os.environ["MPLBACKEND"] = "Agg"

   from IPython.core.interactiveshell import InteractiveShell
   from IPython.utils.capture import capture_output

   PORT = int(sys.argv[1])
   FORMATS = {
       "text/plain": "text",
       "text/html": "html",
       "text/markdown": "markdown",
       "text/latex": "latex",
       "image/png": "png",
       "image/jpeg": "jpeg",
       "image/svg+xml": "svg",
       "application/json": "json",
       "application/javascript": "javascript",
   }

   shell = InteractiveShell.instance(colors="NoColor")
   # Return values and errors in the response, not in stdout.
   shell.displayhook.write_output_prompt = lambda: None
   shell.displayhook.write_format_data = lambda *a, **k: None
   shell.showtraceback = lambda *a, **k: None
   shell.showsyntaxerror = lambda *a, **k: None
   running = False


   def interrupt(signum, frame):
       # Stop a running cell. An idle kernel ignores the signal.
       if running:
           raise KeyboardInterrupt


   def formats(data):
       return {
           FORMATS[kind]: value
           for kind, value in data.items()
           if kind in FORMATS
       }


   def figures():
       if "matplotlib.pyplot" not in sys.modules:
           return []
       import matplotlib.pyplot as plt

       images = []
       for number in plt.get_fignums():
           buffer = io.BytesIO()
           plt.figure(number).savefig(
               buffer, format="png", bbox_inches="tight"
           )
           png = base64.b64encode(buffer.getvalue()).decode()
           images.append({"png": png})
       plt.close("all")
       return images


   def describe(error):
       if error is None:
           return None
       if isinstance(error, SyntaxError):
           lines = traceback.format_exception_only(error)
       else:
           # Skip the frame of the kernel itself.
           lines = traceback.format_exception(
               type(error), error, error.__traceback__.tb_next
           )
       return {
           "name": type(error).__name__,
           "message": str(error),
           "traceback": lines,
       }


   def run(code):
       global running
       running = True
       try:
           with capture_output(display=True) as captured:
               cell = shell.run_cell(code, store_history=True)
       finally:
           running = False

       results = [formats(output.data) for output in captured.outputs]
       results += figures()
       if isinstance(cell.result, (dict, list)):
           results.append({"json": cell.result})
       elif cell.result is not None:
           data, _ = shell.display_formatter.format(cell.result)
           results.append(formats(data))

       stdout, stderr = captured.stdout, captured.stderr
       return {
           "logs": {
               "stdout": [stdout] if stdout else [],
               "stderr": [stderr] if stderr else [],
           },
           "results": results,
           "error": describe(
               cell.error_before_exec or cell.error_in_exec
           ),
           "executionCount": cell.execution_count,
       }


   class Kernel(BaseHTTPRequestHandler):
       def do_GET(self):
           self.reply(b"ready")

       def do_POST(self):
           length = int(self.headers["Content-Length"])
           code = self.rfile.read(length).decode()
           result = json.dumps(run(code), default=repr)
           self.reply(result.encode())

       def reply(self, body):
           self.send_response(200)
           self.send_header("Content-Length", str(len(body)))
           self.end_headers()
           self.wfile.write(body)

       def log_message(self, *args):
           pass


   signal.signal(signal.SIGINT, interrupt)
   # HTTPServer looks up the container hostname, which is too
   # long to resolve.
   TCPServer.allow_reuse_address = True
   TCPServer(("0.0.0.0", PORT), Kernel).serve_forever()
   ```

   The kernel runs the body of each `POST` request as an IPython cell, and returns what 0.12 returned: standard output and standard error, one result for each value that the cell displays, a PNG for each open matplotlib figure, the value of the last expression, and the error. It handles one request at a time.
3. Add the result and context types before your class:

   *src/index.tsts*



   ```ts
   type Execution = {
   	logs: { stdout: string[]; stderr: string[] };
   	// One object for each value, keyed by format.
   	results: Record<string, string | object>[];
   	error: {
   		name: string;
   		message: string;
   		traceback: string[];
   	} | null;
   	executionCount: number;
   };

   type CodeContext = {
   	id: string;
   	port: number;
   	cwd: string;
   	env?: Record<string, string>;
   };

   const DEFAULT_CONTEXT: CodeContext = {
   	id: "default",
   	port: 8800,
   	cwd: "/workspace",
   };

   // Each kernel runs as a server in its own directory.
   const kernelDir = (context: CodeContext) =>
   	`${SERVERS}/kernel-${context.port}`;
   ```

4. Add methods to your class that start a kernel and interrupt it:

   *src/index.tsts*



   ```ts
   export class MySandbox extends DurableObject<Env> {
   	// ...

   	// Ports of the kernels that answered in this container.
   	private kernels = new Set<number>();

   	private async startKernel(
   		context: CodeContext,
   	): Promise<Fetcher> {
   		if (this.kernels.has(context.port)) {
   			return this.container.getTcpPort(context.port);
   		}

   		await startServer(
   			this.container,
   			kernelDir(context),
   			["python3", "/opt/kernel.py", String(context.port)],
   			{ cwd: context.cwd, env: { ...ENV, ...context.env } },
   		);
   		const kernel = await waitForServer(
   			this.container,
   			kernelDir(context),
   			context.port,
   			30_000,
   		);
   		this.kernels.add(context.port);
   		return kernel;
   	}

   	private async interruptKernel(context: CodeContext): Promise<void> {
   		const kill = await this.container.exec([
   			"sh",
   			"-c",
   			`${CURRENT}\ncurrent "$1" && kill -INT "$pid"`,
   			"sh",
   			kernelDir(context),
   		]);
   		await kill.exitCode;
   	}
   }
   ```

   Call `this.kernels.clear()` in `startContainer()`, inside `if (newContainer)`, because a new container has no kernels. If your Durable Object restarts while the container runs, `startServer()` finds the kernel that already runs, and the kernel keeps its variables. If a kernel exits, `waitForServer()` throws with the end of its log.
5. Add a method that runs the calls to one context one at a time, and a `runCode()` method:

   *src/index.tsts*



   ```ts
   export class MySandbox extends DurableObject<Env> {
   	// ...

   	// The last call queued for each context.
   	private queues = new Map<string, Promise<unknown>>();

   	private inContext<T>(id: string, operation: () => Promise<T>): Promise<T> {
   		const previous = this.queues.get(id) ?? Promise.resolve();
   		const result = previous.then(operation);
   		this.queues.set(id, result.catch(() => {}));
   		return result;
   	}

   	async runCode(
   		code: string,
   		options: { context?: string; timeout?: number } = {},
   	): Promise<Execution> {
   		const id = options.context ?? DEFAULT_CONTEXT.id;

   		return this.inContext(id, async () => {
   			await this.ensureRunning();
   			const context = await this.getContext(id);
   			const kernel = await this.startKernel(context);

   			try {
   				const response = await kernel.fetch("http://kernel/", {
   					method: "POST",
   					body: code,
   					signal: AbortSignal.timeout(options.timeout ?? 60_000),
   				});
   				return await response.json<Execution>();
   			} catch (error) {
   				if ((error as Error).name === "TimeoutError") {
   					// Stop the cell, and keep the kernel variables.
   					await this.interruptKernel(context);
   				} else {
   					// The kernel exited. The next call starts a new one.
   					this.kernels.delete(context.port);
   				}
   				throw error;
   			}
   		});
   	}
   }
   ```

   Calls to one context wait for each other, as they did in 0.12. Calls to different contexts run at the same time. Because only one call to a context runs at a time, the time limit starts when the call reaches the kernel, not while it waits for an earlier call, and the interrupt reaches the cell of the call that timed out. The queue also keeps two first calls from starting the same kernel twice.

   0.12 had no default timeout, and a cell that timed out kept running. Here, a call that runs longer than `timeout` throws a `TimeoutError`, and the kernel stops the cell with `KeyboardInterrupt`. Variables that earlier calls defined stay. If the kernel exits, for example because the code runs out of memory, the call throws and the next call starts a kernel without variables.
6. Add methods that replace `createCodeContext()`, `listCodeContexts()`, and `deleteCodeContext()`:

   *src/index.tsts*



   ```ts
   export class MySandbox extends DurableObject<Env> {
   	// ...

   	private async getContext(id: string): Promise<CodeContext> {
   		if (id === DEFAULT_CONTEXT.id) {
   			return DEFAULT_CONTEXT;
   		}

   		const context = await this.ctx.storage.get<CodeContext>(
   			`context:${id}`,
   		);

   		if (!context) {
   			throw new Error(`No code context ${id}`);
   		}

   		return context;
   	}

   	async createCodeContext(
   		options: { cwd?: string; env?: Record<string, string> } = {},
   	): Promise<CodeContext> {
   		// Take the lowest port that no stored context uses.
   		const stored = await this.ctx.storage.list<CodeContext>({
   			prefix: "context:",
   		});
   		const used = new Set([...stored.values()].map((c) => c.port));
   		let port = DEFAULT_CONTEXT.port + 1;

   		while (used.has(port)) {
   			port++;
   		}

   		const context: CodeContext = {
   			id: crypto.randomUUID(),
   			port,
   			cwd: options.cwd ?? "/workspace",
   			env: options.env,
   		};

   		await this.ctx.storage.put(`context:${context.id}`, context);
   		return context;
   	}

   	async listCodeContexts(): Promise<CodeContext[]> {
   		const contexts = await this.ctx.storage.list<CodeContext>({
   			prefix: "context:",
   		});
   		return [DEFAULT_CONTEXT, ...contexts.values()];
   	}

   	async deleteCodeContext(id: string): Promise<void> {
   		// Wait for the calls already queued for the context.
   		return this.inContext(id, async () => {
   			const context = await this.getContext(id);

   			if (this.container.running) {
   				await stopServer(this.container, kernelDir(context));
   				this.kernels.delete(context.port);
   			}

   			await this.ctx.storage.delete(`context:${id}`);
   		});
   	}
   }
   ```

   `createCodeContext()` gives each new context the lowest port after `8800` that no stored context uses, so a new context can take the port of a deleted one.

   The contexts share one container, so code in one context can read the files of the others and reach their ports. Give each user their own sandbox name.
7. Replace each call. Pass the `id` of the context, and `env` for `envVars`:

   *src/index.ts (0.12)ts*



   ```ts
   const sandbox = getSandbox(env.Sandbox, "ada");
   const context = await sandbox.createCodeContext({
   	language: "python",
   	envVars: { REGION: "east" },
   });
   const execution = await sandbox.runCode(
   	"import os; os.environ['REGION']",
   	{ context, timeout: 30_000 },
   );
   ```

   *src/index.ts (1.0)ts*



   ```ts
   const sandbox = env.Sandbox.getByName("ada");
   const context = await sandbox.createCodeContext({
   	env: { REGION: "east" },
   });
   const execution = await sandbox.runCode(
   	"import os; os.environ['REGION']",
   	{ context: context.id, timeout: 30_000 },
   );
   ```

   Then change the code that reads the result:

   | 0.12 | 1.0 |
   | --- | --- |
   | `results[i].text`, `html`, `png`, `jpeg`, `svg`, `latex`, `markdown`, `javascript`, `json` | The same keys. 0.12 returned each format as its own result, such as one `html` result and one `text` result for a pandas DataFrame. The kernel returns one result with both keys. |
   | `results[i].formats()` | `Object.keys(results[i])`. |
   | `results[i].chart`, `results[i].data` | Not returned. The 0.12 Python interpreter did not set them. |
   | `logs.stdout`, `logs.stderr` | The same, with one string for each call. 0.12 also wrote the value of the last line to `stdout`, such as `Out[0]: 215`. The kernel returns that value only in `results`. |
   | `error.name`, `error.message`, `error.traceback` | The same. `error` is `null` when the code succeeds, not `undefined`. |
   | `executionCount` | The same. |
8. Deploy, and send two calls to one sandbox. In this example, a Worker route at `/sandboxes/<name>/code` passes the request body to `runCode()`:

   ```sh
   WORKER="https://<YOUR_WORKER>.<YOUR_SUBDOMAIN>.workers.dev"
   curl "$WORKER/sandboxes/ada/code" --data-binary 'sales = [120, 95]'
   curl "$WORKER/sandboxes/ada/code" --data-binary 'sum(sales)'
   ```

   The second call reads the variable that the first call defined:

   ```json
   {
   	"logs": { "stdout": [], "stderr": [] },
   	"results": [{ "text": "215" }],
   	"error": null,
   	"executionCount": 2
   }
   ```

Variables that 0.12 contexts held stay in the 0.12 container. After the switch, run your setup code again, and create your contexts again, because 0.12 context IDs are not in the storage of your Durable Object.

## Run JavaScript in a Dynamic Worker

Run JavaScript in a [Dynamic Worker](https://developers.cloudflare.com/dynamic-workers/) that your Worker loads, so JavaScript needs no container.

1. Add a Worker Loader binding to your Worker configuration:

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   *cloudflare.config.tsts*



   ```ts
   import { bindings, defineConfig } from "cf/config";
   import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

   export default defineConfig({
   	worker: {
   		name: "my-sandbox-worker",
   		entrypoint,
   		// Set this to today's date
   		compatibilityDate: "2026-12-08",
   		env: {
   			LOADER: bindings.workerLoader(),
   		},
   	},
   });
   ```

   Wrangler

   ```jsonc
   {
   	"worker_loaders": [
   		{
   			"binding": "LOADER",
   		},
   	],
   }
   ```

   ```toml
   [[worker_loaders]]
   binding = "LOADER"
   ```

   The following content appears twice: first for the Cloudflare CLI ( `cf`), then for Wrangler. Use `cf` for new projects. In an existing project, use the CLI that the project already uses.

   Cloudflare CLI

   ```sh
   cf workers types
   ```

   Wranglernpmyarnpnpm

   ```
   npx wrangler types
   ```

   ```
   yarn wrangler types
   ```

   ```
   pnpm wrangler types
   ```

2. Create `src/sandbox.ts` with the `runJavaScript()` function from [Build an AI code interpreter](https://developers.cloudflare.com/sandbox/get-started/build-an-ai-code-interpreter/#2-run-code-in-a-sandbox).
3. Replace each `runCode()` call for JavaScript:

   *src/index.ts (0.12)ts*



   ```ts
   const execution = await sandbox.runCode(
   	"[2, 3, 5, 7].reduce((a, b) => a + b)",
   	{ language: "javascript" },
   );
   ```

   *src/index.ts (1.0)ts*



   ```ts
   import { runJavaScript } from "./sandbox";

   const output = await runJavaScript(
   	env,
   	"return [2, 3, 5, 7].reduce((a, b) => a + b);",
   );
   ```

   `output` is `{ "result": 17, "logs": [] }`, and `logs` holds the `console.log()` output. The code runs as the body of an async function, so it must `return` its result. 0.12 returned the value of the last expression instead. The code has no network access. For the limits that `runJavaScript()` sets, refer to [Build an AI code interpreter](https://developers.cloudflare.com/sandbox/get-started/build-an-ai-code-interpreter/#2-run-code-in-a-sandbox).

Each call loads a new Dynamic Worker, so variables do not carry over. Put the values that the code needs into the code. 0.12 compiled TypeScript before running it. To run TypeScript, compile it first with [`@cloudflare/worker-bundler`](https://developers.cloudflare.com/dynamic-workers/getting-started/#using-typescript-and-npm-dependencies).

## Replace streaming output

The kernel returns the output of a cell when the cell finishes, so `runCodeStream()`, `onStdout`, `onStderr`, and `onResult` have no 1.0 version. To send output while code runs, run the code as a command with `python3 -`, pass it on standard input, and return `stdout` from the process, as in [Move commands](https://developers.cloudflare.com/sandbox/sdk/migrate/commands/#stream-output). A command does not keep variables.

## Related resources

- [Run Python code](https://developers.cloudflare.com/sandbox/commands/run-python-code/)
- [Build an AI code interpreter](https://developers.cloudflare.com/sandbox/get-started/build-an-ai-code-interpreter/)
- [Dynamic Workers](https://developers.cloudflare.com/dynamic-workers/)
- [Stream command output](https://developers.cloudflare.com/sandbox/commands/stream-command-output/)
- [Durable Object Container API](https://developers.cloudflare.com/containers/api/durable-object-container/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/sandbox/sdk/migrate/code-interpreter/#page","headline":"Replace the code interpreter","description":"Replace @cloudflare/sandbox 0.12 runCode(), code contexts, and runCodeStream() with an IPython kernel for Python and a Dynamic Worker for JavaScript.","url":"https://developers.cloudflare.com/sandbox/sdk/migrate/code-interpreter/","inLanguage":"en","image":"https://developers.cloudflare.com/sandbox/sdk/migrate/code-interpreter/og.png?v=93bda7a31bc337fe","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
