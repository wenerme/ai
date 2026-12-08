---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Replace @cloudflare/sandbox 0.12 mountBucket() and unmountBucket() with S3Mount, which mounts the same prefix without bucket credentials in the container.
title: Move bucket mounts
image: https://developers.cloudflare.com/sandbox/sdk/migrate/bucket-mounts/og.png?v=0e403e8d48727f35
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/sandbox/llms.txt
> Use this file to discover all available pages before exploring further.

# Move bucket mounts

Move your 0.12 bucket mounts to `S3Mount`, which mounts the same bucket prefix without bucket credentials in the container. `S3Gateway` in your Worker signs each storage request. In 0.12, `mountBucket()` put the credentials in the container, or mounted through an R2 binding.

## Before you start

Your 1.0 class replaces the 0.12 `Sandbox` class, and has the `container` getter, the `ensureRunning()` and `startContainer()` methods, and the `ENV` constant from [Replace the Sandbox class](https://developers.cloudflare.com/sandbox/sdk/migrate/replace-the-sandbox-class/). Its image has `sandbox-shim`, which `S3Mount` uses. `S3Mount` reaches `S3Gateway` through `this.ctx.exports`, which needs compatibility date `2025-11-17` or later, or the `enable_ctx_exports` flag.

This page replaces `mountBucket()`, `unmountBucket()`, their options, and their errors. To build the same mount in a new project, refer to [Mount an R2 bucket](https://developers.cloudflare.com/sandbox/files/mount-an-r2-bucket/).

## Mount the bucket

1. Add FUSE and `s3fs` to your `Dockerfile`:

   *Dockerfiledockerfile*



   ```dockerfile
   RUN apt-get update \
   	&& apt-get install -y --no-install-recommends \
   		ca-certificates fuse3 git python3 s3fs \
   	&& rm -rf /var/lib/apt/lists/*
   ```

2. Export `S3Gateway` from the main module of your Worker:

   *src/index.tsts*



   ```ts
   import {
   	S3Mount,
   	SandboxS3MountError,
   } from "@cloudflare/sandbox";

   // S3Mount sends each storage request to this entrypoint.
   export { S3Gateway } from "@cloudflare/sandbox";
   ```

   Then add the endpoint and name of the bucket as variables, and its credentials as secrets, as in steps 3 and 4 of [Mount an R2 bucket](https://developers.cloudflare.com/sandbox/files/mount-an-r2-bucket/#mount-a-bucket-prefix). 0.12 read `AWS_*` and `R2_*` variables from the environment. `S3Mount` uses only the credentials that you pass to it.

   1.0 cannot mount a bucket through an R2 binding. If your 0.12 code called `mountBucket()` with a binding name and no `endpoint`, create an [R2 API token](https://developers.cloudflare.com/r2/api/tokens/) with the **Object Read & Write** permission for that bucket.
3. Replace `mountBucket()` with a method that mounts the prefix for the sandbox:

   *src/index.ts (0.12)ts*



   ```ts
   const sandbox = getSandbox(env.Sandbox, job);
   await sandbox.mountBucket(env.S3_BUCKET, "/data", {
   	endpoint: env.S3_ENDPOINT,
   	prefix: `/jobs/${job}/`,
   });
   ```

   *src/index.ts (1.0)ts*



   ```ts
   export class MySandbox extends DurableObject<Env> {
   	// ...

   	// One S3Mount serves every container of this Durable Object.
   	private readonly mounts = new S3Mount(
   		this.container,
   		this.ctx.exports.S3Gateway,
   	);

   	private async mountData(): Promise<void> {
   		// The name that your Worker passed to getByName(),
   		// or to getSandbox() in 0.12
   		const job = this.ctx.id.name;

   		if (!job) {
   			throw new Error("Open the sandbox with getByName()");
   		}

   		await this.mounts.mount({
   			mountPath: "/data",
   			source: {
   				type: "s3",
   				endpoint: this.env.S3_ENDPOINT,
   				region: "auto",
   				bucket: this.env.S3_BUCKET,
   				credentials: {
   					type: "static",
   					accessKeyId: this.env.S3_ACCESS_KEY_ID,
   					secretAccessKey: this.env.S3_SECRET_ACCESS_KEY,
   				},
   			},
   			keyPrefix: `jobs/${job}`,
   			access: "read-write",
   		});
   	}
   }
   ```

   The options change as follows:

   | 0.12 | 1.0 |
   | --- | --- |
   | The `bucket` argument | `source.bucket` |
   | `endpoint` | `source.endpoint`, and `region`, which is `auto` for R2 |
   | `prefix: "/jobs/ada/"` | `keyPrefix: "jobs/ada"`. It cannot start with `/`, and `S3Mount` adds the trailing `/` |
   | `readOnly: true` | `access: "read-only"`. `access` is required |
   | `s3fsOptions: ["name=value"]` | `s3fsOptions: { name: "value" }`. `S3Mount` always sets `nomixupload`, which 0.12 added only for R2, and rejects it here |
   | `credentials` | `source.credentials`, with `type: "static"` |
   | `provider`, `credentialProxy` | Remove them. `S3Gateway` signs every request |
4. Mount the prefix in each method that uses it:

   *src/index.tsts*



   ```ts
   export class MySandbox extends DurableObject<Env> {
   	// ...

   	async listFiles(): Promise<string> {
   		await this.ensureRunning();
   		await this.mountData();

   		const ls = await this.container.exec(["ls", "-la"], {
   			cwd: "/data",
   			env: ENV,
   		});
   		const output = await ls.output();
   		return new TextDecoder().decode(output.stdout);
   	}
   }
   ```

   A mount lasts until the container stops, in 0.12 and in 1.0. Calling `mount()` again with the same request reuses the mount. A request with other settings for a mounted path throws `SandboxS3MountError` with code `S3_MOUNT_CONFLICT`, where 0.12 threw `InvalidMountConfigError`.
5. Replace `unmountBucket()`, and check errors by their `code`:

   *src/index.ts (0.12)ts*



   ```ts
   await sandbox.unmountBucket("/data");
   ```

   *src/index.ts (1.0)ts*



   ```ts
   export class MySandbox extends DurableObject<Env> {
   	// ...

   	async unmountData(): Promise<string> {
   		try {
   			await this.mounts.unmount("/data");
   			return "unmounted";
   		} catch (error) {
   			if (SandboxS3MountError.is(error)) {
   				return error.code;
   			}

   			throw error;
   		}
   	}
   }
   ```

   `S3_MOUNT_BUSY` means that a process still uses the path. Requests to the path stay denied. Stop the process and call `unmount()` again. The 0.12 errors map as follows:

   | 0.12 | 1.0 |
   | --- | --- |
   | `InvalidMountConfigError` | `TypeError` for an invalid request, such as a `keyPrefix` that starts with `/`, and `S3_MOUNT_CONFLICT` for a path in use |
   | `MissingCredentialsError` | None. `source.credentials` is required |
   | `S3FSMountError`, `BucketMountError` | `S3_MOUNT_FAILED` |
   | `BucketUnmountError` | `S3_MOUNT_BUSY` when a process uses the path |

## If you moved outbound rules

Each mount registers an intercept for its own hostname. That intercept receives requests only if the mount runs before the `interceptAllOutboundHttp()` call from [Move outbound rules](https://developers.cloudflare.com/sandbox/sdk/migrate/outbound-traffic/). A mount after that call fails with `cannot verify the new FUSE connection`, because your `Outbound` entrypoint receives the storage requests. Registering the catch-all again later does not affect a mount that came first.

Mount the prefix in the `try` block of `startContainer()`, before `intercept()`:

*src/index.tsts*

```ts
export class MySandbox extends DurableObject<Env> {
	// ...

	private async startContainer(): Promise<void> {
		const newContainer = !this.container.running;

		if (newContainer) {
			this.container.start({
				image: this.container.images.sandbox,
				instance: "standard-1",
				env: ENV,
				enableInternet: ENABLE_INTERNET,
			});
		}

		try {
			if (newContainer) {
				// Replaces onStart().
				await this.ctx.storage.put("startedAt", Date.now());
			}
			// Mount before the catch-all intercept.
			await this.mountData();
			await this.intercept();
			await this.trust();
			await this.container.setInactivityTimeout(INACTIVITY_TIMEOUT_MS);
		} catch (error) {
			// The next request starts a new container.
			await this.container.destroy();
			throw error;
		}
	}
}
```

Remove the `mountData()` calls from the other methods. A path that you mount after `intercept()` does not work, so mount every path that the sandbox needs here. To mount a path later, open a new sandbox. A restarted Durable Object runs `startContainer()` again, and `mount()` reuses a mount that already matches.

Each mount uses one of the [64 intercept targets](https://developers.cloudflare.com/containers/api/durable-object-container/#interceptoutboundhttp) of the container, and `unmount()` does not free it. Move outbound rules uses two. Give each job its own sandbox name instead of mounting a new prefix for each job in one container.

## Replace localBucket

0.12 mounted with `localBucket: true` during local development (`cf dev` or `wrangler dev`) by copying files between the container and an R2 binding. `S3Mount` works locally with an S3-compatible server on your machine instead. Refer to [Develop locally](https://developers.cloudflare.com/sandbox/files/mount-an-r2-bucket/#develop-locally).

## Mounts at the switch

A 0.12 mount ends with the 0.12 container, and the objects stay in the bucket. After the switch, the mount path does not exist in the new container until `mountData()` runs. Files that 0.12 wrote under `prefix: "/jobs/ada/"` appear at the same paths under `keyPrefix: "jobs/ada"`.

If your 0.12 class also had outbound rules, the stored rules can include handlers named `r2EgressMount` and `s3CredentialProxyMount` for mounts that were active at the switch. The entrypoint from Move outbound rules skips them.

## Check the mount

After you deploy the switch, call `listFiles()` in a sandbox that mounted its prefix in 0.12. It lists the files that 0.12 wrote:

```txt
total 9
drwxrwxrwx 1 root root 4096 Jan  1  1970 .
drwxr-xr-x 1 2346 2346  140 Sep 27 20:20 ..
-rw-r--r-- 1 root root   20 Sep 27 20:11 hello.txt
drwxr-xr-x 1 root root 4096 Sep 27 20:11 sub
```

`this.mounts.inspect("/data")` reports the state of the mount. A working mount returns an `attachment` status of `managed`, a `fuse` status of `connected`, and a `gateway` status of `reachable` with an `upstream` status of `usable`.

## Related resources

- [Mount an R2 bucket](https://developers.cloudflare.com/sandbox/files/mount-an-r2-bucket/)
- [S3Mount API](https://developers.cloudflare.com/sandbox/reference/s3-mounts/)
- [R2 API tokens](https://developers.cloudflare.com/r2/api/tokens/)
- [Move outbound rules](https://developers.cloudflare.com/sandbox/sdk/migrate/outbound-traffic/)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/sandbox/sdk/migrate/bucket-mounts/#page","headline":"Move bucket mounts","description":"Replace @cloudflare/sandbox 0.12 mountBucket() and unmountBucket() with S3Mount, which mounts the same prefix without bucket credentials in the container.","url":"https://developers.cloudflare.com/sandbox/sdk/migrate/bucket-mounts/","inLanguage":"en","image":"https://developers.cloudflare.com/sandbox/sdk/migrate/bucket-mounts/og.png?v=0e403e8d48727f35","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
