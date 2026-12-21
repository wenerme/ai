---
date: "2018-05-21T15:00:00+00:00"
aliases:
  - /en-us/seek-help
---

# Support Options

- [Commercial support](https://about.gitea.com/)
- [Discord](https://discord.gg/Gitea)
- [Forum](https://forum.gitea.com/)
- [Matrix](https://matrix.to/#/#gitea-space:matrix.org)
- Chinese [forum](https://forum.gitea.com/c/chinese-only/5) or QQ group 328432459

## Report a bug

[Open a GitHub issue](https://github.com/go-gitea/gitea/issues).

> **note**: Remove sensitive data from `app.ini` before sharing it.

- List steps to reproduce the bug, preferably on [demo.gitea.com](https://demo.gitea.com).
- Include `app.ini`, errors and relevant `debug` or `trace` logs.
  - For systemd, run `journalctl --lines 1000 --unit gitea`.
  - For Docker, run `docker logs --tail 1000 <gitea-container>`.
- For slow or stuck requests, get a stack trace from **Site Administration → Monitoring → Trace → Download diagnosis report**.

## Collect debug logs

Replace all `[log]` sections in `app.ini` with these settings.

```ini
[log]
LEVEL=debug
MODE=console,file
```

Find log files in `%(GITEA_WORK_DIR)/log` by default.
For SQL logs, set `LOG_SQL=true` under `[database]`.

## Collect a stack trace without the web UI

1. Enable profiling in `app.ini`.

   ```ini
   [server]
   ENABLE_PPROF = true
   ```

2. Restart Gitea and reproduce the problem.
3. While requests hang, open `http://127.0.0.1:6060/debug/pprof/goroutine?debug=1` on the server with `curl` or a browser.
