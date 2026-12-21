---
date: "2019-04-02T17:06:00+01:00"
aliases:
  - /en-us/logging-configuration
---

# Logging Configuration

Gitea logs to the console by default. See [Support Options](../help/support.md) for bug reports and [Audit Logging](audit-logging.md) to track changes.

## `[log]` in `app.ini`

| Setting | Default | Purpose |
| --- | --- | --- |
| `ROOT_PATH` | `%(GITEA_WORK_DIR)/log` | Log directory |
| `MODE` | `console` | Comma-separated default outputs |
| `LEVEL` | `Info` | Minimum severity |
| `BUFFER_LEN` | `10000` | Buffered events per output |
| `STACKTRACE_LEVEL` | `None` | Minimum severity for stack traces |
| `logger.router.MODE` | `,` | Router log outputs |
| `logger.access.MODE` | Empty | Access log outputs |
| `logger.xorm.MODE` | `,` | XORM log outputs |

Set `LEVEL` and `STACKTRACE_LEVEL` to `Trace`, `Debug`, `Info`, `Warn`, `Error`, `Fatal` or `None`.
For `logger.<logger-name>.MODE`, list outputs, use `,` to inherit `MODE` or leave it empty to disable the logger.

## Examples

### Defaults

```ini
[log]
ROOT_PATH = %(GITEA_WORK_DIR)/log
MODE = console
LEVEL = Info
STACKTRACE_LEVEL = None
logger.router.MODE = ,
logger.xorm.MODE = ,
logger.access.MODE =

[log.console]
MODE = console
FLAGS = stdflags
PREFIX =
```

### Log access to a file and disable router logs

```ini
[log]
logger.router.MODE =
logger.access.MODE = access-file

[log.access-file]
MODE = file
LEVEL = Info
FILE_NAME = access.log
```

### Set a level per file

```ini
[log]
LEVEL = Warn
MODE = file, file-error

[log.file-error]
MODE = file
LEVEL = Error
FILE_NAME = file-error.log
```

## Log outputs

Set options in `[log.<mode-name>]`. Outputs inherit all settings except `MODE` from `[log]`.

### Shared settings

| Setting | Purpose |
| --- | --- |
| `MODE` | `console`, `file` or `conn` (defaults to the section name) |
| `LEVEL` | Minimum severity |
| `STACKTRACE_LEVEL` | Minimum severity for stack traces |
| `PREFIX` | Text before each message (default empty) |
| `COLORIZE` | Console colors (on for supported terminals) |
| `EXPRESSION` | Regular expression matching the message or `longfilename:linenumber:functionname` |
| `FLAGS` | Comma-separated fields before each message (`stdflags` by default, `none` for access logs) |

#### `FLAGS`

| Flag | Output |
| --- | --- |
| `none` or `,` | No fields |
| `date` | Local date (`2009/01/23`) |
| `time` | Local time (`01:23:23`) |
| `microseconds` | Time with microseconds (`01:23:23.123123`) |
| `longfile` | Full path and line (`/a/b/c/d.go:23`) |
| `shortfile` | Filename and line (`d.go:23`) |
| `medfile` | Shortened path and line |
| `funcname` | Full function name |
| `shortfuncname` | Short function name |
| `utc` | Date and time in UTC |
| `levelinitial` | Level initial (`[I]`) |
| `level` | Full level (`[INFO]`) |
| `gopid` | `[no-gopid]` (deprecated) |
| `stdflags` | `date,time,medfile,shortfuncname,levelinitial` |

### Console mode

Console logs go to `stdout` by default. Set `STDERR = true` to use `stderr`.

### File mode

| Setting | Default | Purpose |
| --- | --- | --- |
| `FILE_NAME` | `gitea.log` (`access.log` for access logs) | Path relative to `ROOT_PATH` |
| `MAX_SIZE_SHIFT` | `28` | Rotate at `1 << MAX_SIZE_SHIFT` bytes (default 256 MiB) |
| `LOG_ROTATE` | `true` | Rotate and clean up logs |
| `DAILY_ROTATE` | `true` | Rotate daily |
| `MAX_DAYS` | `7` | Days to keep rotated files |
| `COMPRESS` | `true` | Gzip rotated files |
| `COMPRESSION_LEVEL` | `-1` | `-1` (default), `-2` (Huffman only) or `1` (fastest) to `9` (smallest) |

### Conn mode

| Setting | Default | Purpose |
| --- | --- | --- |
| `ADDR` | `:7020` | Network address or Unix socket path |
| `PROTOCOL` | `tcp` | `tcp`, `unix` or `udp` |
| `RECONNECT_ON_MSG` | `false` | New connection per message |
| `RECONNECT` | `false` | No practical effect |

With `RECONNECT_ON_MSG = false`, restart Gitea to restore a lost connection.

### Router logger

| Message | Level |
| --- | --- |
| `started` | `Trace` |
| `polling` | `Info` |
| `completed` | `Info` by default |
| `completed` for `/assets`, successful Actions runner task polls and long polls | `Trace` |
| `completed` without a known route handler | `Error` |
| `slow` or `failed` | `Warn` |

### XORM logger

Set `LOG_SQL = true` in `[database]` to log SQL.
At runtime, use `gitea manager logging log-sql` to enable it or `gitea manager logging log-sql --off` to disable it.

### Access logger

Set `[log].logger.access.MODE` to an output with level `Info` or lower.

#### Access log template

Set `[log].ACCESS_LOG_TEMPLATE` to a Go template. Syntax errors prevent Gitea from starting.
The default uses [Combined Log Format](https://httpd.apache.org/docs/2.4/logs.html#combined).

```tmpl
{{.Ctx.RemoteHost}} - {{.Identity}} {{.Start.Format "[02/Jan/2006:15:04:05 -0700]" }} "{{.Ctx.Req.Method}} {{.Ctx.Req.URL.RequestURI}} {{.Ctx.Req.Proto}}" {{.ResponseWriter.Status}} {{.ResponseWriter.Size}} "{{.Ctx.Req.Referer}}" "{{.Ctx.Req.UserAgent}}"
```

| Field | Value |
| --- | --- |
| `Ctx` | Client IP (`RemoteHost`), IP and port (`RemoteAddr`) and request (`Req`) |
| `Identity` | Signed-in username or `-` |
| `Start` | Request start time |
| `ResponseWriter` | Response `Status` and `Size` |
| `RequestID` | First nonempty configured header value or `-` |

Set `[log].REQUEST_ID_HEADERS` to a comma-separated list of headers such as `X-Request-ID`.

## Reopen files or pause logging

Reopen logs with `gitea manager logging release-and-reopen` or send `SIGUSR1` on Unix.

Use `gitea manager logging pause` and `gitea manager logging resume` for short pauses.
After `BUFFER_LEN` events per output, further events go only to `stderr`.

## Use `logrotate`

1. Set `LOG_ROTATE = false` in `app.ini`.
2. Install and configure `logrotate` for all logs. See `man 8 logrotate`.
3. In `postrotate`/`endscript`, run `gitea manager logging release-and-reopen` or signal Gitea with `kill -USR1` (`kill -10` if `SIGUSR1` is 10).
4. Test with `logrotate /etc/logrotate.conf --debug`.

For step 3 on Docker, run either command on the host.

```sh
docker exec -u $OS_USER $CONTAINER_NAME sh -c 'gitea manager logging release-and-reopen'
```

```sh
docker exec $CONTAINER_NAME sh -c '/bin/s6-svc -1 /etc/s6/gitea/'
```

To rotate immediately, run `logrotate /etc/logrotate.conf --force`.
