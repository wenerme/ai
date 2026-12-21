---
date: "2018-05-11T11:00:00+02:00"
aliases:
  - /en-us/fail2ban-setup
---

# Fail2ban Setup

**Test your configuration to avoid locking yourself out.**

## Log failed sign-ins

Enable file logging in `app.ini`.

```ini
[log]
MODE = file
```

Check `gitea.log` for web and built-in SSH failures.

```log
[W] Failed authentication attempt for user from xxx.xxx.xxx.xxx:0: user's password is invalid [uid: 1, name: user]
[W] Failed authentication attempt from xxx.xxx.xxx.xxx:53122
```

> **note**: For OpenSSH, use Fail2ban's `sshd` jail. With the default Docker image, save OpenSSH logs to a separate file and set the jail's `logpath` to it.

## Behind a reverse proxy

1. In Nginx, forward the client's IP address.

   ```
   proxy_set_header X-Real-IP $remote_addr;
   ```

2. In [`app.ini`](./config-cheat-sheet.md#security-security), replace `172.17.0.0/16` with your proxy's IP address or network.

   ```ini
   [security]
   REVERSE_PROXY_LIMIT = 1
   REVERSE_PROXY_TRUSTED_PROXIES = 127.0.0.0/8,::1/128,172.17.0.0/16
   ```

## Configure Fail2ban

1. Save this filter as `/etc/fail2ban/filter.d/gitea.local`. Keep the strict username match to avoid banning the wrong IP.

   ```ini
   [Definition]
   failregex = ^[^\[]*\[[A-Z]\] Failed authentication attempt(?: for\s+\S+)?\s+from <HOST>(?!.*\sfrom\s)
   ignoreregex =
   ```

2. Create `/etc/fail2ban/jail.d/gitea.local`. After 10 failures in an hour, this jail blocks all ports for 15 minutes.

   ```ini
   [gitea]
   enabled = true
   filter = gitea
   logpath = /var/lib/gitea/log/gitea.log
   maxretry = 10
   findtime = 3600
   bantime = 900
   action = iptables-allports
   ```

   Set `logpath` to `gitea.log` under [`[log] ROOT_PATH`](./config-cheat-sheet.md#log-log). For the standard Docker image, use `gitea/log/gitea.log` under the host directory mounted at `/data`.
   Set `maxretry` high enough for clients with multiple SSH keys. Each rejected key counts.

3. For Docker, add a `FORWARD` jail in `/etc/fail2ban/jail.d/gitea-docker.local` with the same `logpath`.

   ```ini
   [gitea-docker]
   enabled = true
   filter = gitea
   logpath = /var/lib/gitea/log/gitea.log
   maxretry = 10
   findtime = 3600
   bantime = 900
   action = iptables-allports[chain="FORWARD"]
   ```

4. Run `service fail2ban restart`, then check `fail2ban-client status gitea`.
