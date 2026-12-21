---
date: "2016-12-21T15:00:00-02:00"
aliases:
  - /en-us/windows-service
---

# Register as a Windows service

## Prerequisites

Open Command Prompt as Administrator. Replace `C:\gitea` with your installation directory.

1. Run `echo %COMPUTERNAME%`.
2. For Local System, set `RUN_USER` in `C:\gitea\custom\conf\app.ini` to the computer name followed by `$`.

   ```ini title="app.ini"
   RUN_USER = COMPUTERNAME$
   ```

For SQLite, use an absolute database path.

```ini title="app.ini"
[database]
PATH = c:/gitea/data/gitea.db
```

## Register Gitea

1. Create the service.

   ```sh
   sc.exe create gitea start= auto binPath= "\"C:\gitea\gitea.exe\" web --config \"C:\gitea\custom\conf\app.ini\""
   ```

2. In Windows Services, right-click **gitea** and select **Start**.
3. Open `http://localhost:3000` or use your configured port.

### Service startup type

If Gitea times out during boot, delay startup.

```sh
sc.exe config gitea start= delayed-auto
```

### Adding startup dependencies

To start Gitea after MariaDB, add a dependency.

```sh
sc.exe config gitea depend= mariadb
```

## Unregister Gitea

```sh
sc.exe delete gitea
```
