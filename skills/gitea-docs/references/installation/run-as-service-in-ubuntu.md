---
date: "2017-07-21T12:00:00+02:00"
aliases:
  - /en-us/linux-service
---

# Run as a Linux service

## Using systemd

1. Copy [gitea.service](https://github.com/go-gitea/gitea/blob/main/contrib/service/systemd/gitea.service) to `/etc/systemd/system/gitea.service`.
2. Set the user, home directory and paths. Uncomment required dependencies.
3. If you change the port, set `HTTP_PORT` under `[server]` in `app.ini` and adjust `ROOT_URL`.
   For HTTP, `--port 8080` in `ExecStart` requires write access to `app.ini`.
4. Run `sudo systemctl enable gitea --now` or use both commands below.

   ```sh
   sudo systemctl enable gitea
   sudo systemctl start gitea
   ```

## Using Supervisor

1. On Ubuntu, install Supervisor and create the log directory.

   ```sh
   sudo apt install supervisor
   sudo mkdir -p /var/log/gitea
   ```

2. Append the [sample configuration](https://github.com/go-gitea/gitea/blob/main/contrib/service/supervisor/gitea) to `/etc/supervisor/supervisord.conf`.
3. Adjust the user (`git`), home (`/home/git`), `directory` and `command`.
4. Run `sudo systemctl enable supervisor --now` or use both commands below.

   ```sh
   sudo systemctl enable supervisor
   sudo systemctl start supervisor
   ```

5. Load the configuration with `sudo supervisorctl update`.
