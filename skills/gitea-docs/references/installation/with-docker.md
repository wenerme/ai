---
date: "2020-03-19T19:27:00+02:00"
aliases:
  - /en-us/install-with-docker
---

# Installation with Docker

Use [Docker Compose](https://docs.docker.com/compose/install/) with the rootful image.
The [rootless image](with-docker-rootless.md) uses different volumes. Do not switch by changing `image` alone.

## Basics

1. In a new `gitea` directory, save this as `docker-compose.yml`.
   Use SQLite or [add a database service](#databases).

   ```yaml
   networks:
     gitea:
       external: false

   services:
     server:
       image: docker.gitea.com/gitea:@dockerVersion@
       container_name: gitea
       restart: always
       networks:
         - gitea
       volumes:
         - ./gitea:/data
         - /etc/timezone:/etc/timezone:ro
         - /etc/localtime:/etc/localtime:ro
       ports:
         - "3000:3000"
         - "222:22"
       environment:
         - USER_UID=1000
         - USER_GID=1000
   ```

2. Choose `:latest` (stable), `:28` (latest 28.x) or `:28.5.0` (pinned).
   Nightly tags are `:main-nightly` (development) and `:28-nightly` (release branch).
3. Match `USER_UID` and `USER_GID` to the owner of the host directory mounted at `/data` to avoid startup errors.
4. [Set a unique secret key](#installation-secrets) before startup.

## Ports

Change the host port on the left of each mapping.

```diff
    ports:
-     - "3000:3000"
-     - "222:22"
+     - "8080:3000"
+     - "2221:22"
```

## Databases

Edit `docker-compose.yml` for your database.

### MySQL database

```diff
services:
  server:
    environment:
      - USER_UID=1000
      - USER_GID=1000
+      - GITEA__database__DB_TYPE=mysql
+      - GITEA__database__HOST=db:3306
+      - GITEA__database__NAME=gitea
+      - GITEA__database__USER=gitea
+      - GITEA__database__PASSWD=gitea
+    depends_on:
+      - db
+
+  db:
+    image: docker.io/library/mysql:8
+    restart: always
+    environment:
+      - MYSQL_ROOT_PASSWORD=gitea
+      - MYSQL_USER=gitea
+      - MYSQL_PASSWORD=gitea
+      - MYSQL_DATABASE=gitea
+    networks:
+      - gitea
+    volumes:
+      - ./mysql:/var/lib/mysql
```

### PostgreSQL database

> **note**: Pin the latest [supported PostgreSQL major version](database-preparation.md).
For major upgrades, use `pg_upgrade` or dump and restore the database.
```diff
services:
  server:
    environment:
      - USER_UID=1000
      - USER_GID=1000
+      - GITEA__database__DB_TYPE=postgres
+      - GITEA__database__HOST=db:5432
+      - GITEA__database__NAME=gitea
+      - GITEA__database__USER=gitea
+      - GITEA__database__PASSWD=gitea
+    depends_on:
+      - db
+
+  db:
+    image: docker.io/library/postgres:18
+    restart: always
+    environment:
+      - POSTGRES_USER=gitea
+      - POSTGRES_PASSWORD=gitea
+      - POSTGRES_DB=gitea
+    networks:
+      - gitea
+    volumes:
+      - ./postgres:/var/lib/postgresql
```

## Named volumes

Docker manages permissions for named volumes.

```diff
+volumes:
+  gitea:
+    driver: local
+
services:
  server:
    volumes:
-      - ./gitea:/data
+      - gitea:/data
```

## Installation secrets

1. [Generate a unique `SECRET_KEY`](../administration/command-line.md#generate).
   The installer generates `INTERNAL_TOKEN` unless you supply one.

   ```bash
   docker run -it --rm docker.gitea.com/gitea:@dockerVersion@ gitea generate secret SECRET_KEY
   docker run -it --rm docker.gitea.com/gitea:@dockerVersion@ gitea generate secret INTERNAL_TOKEN
   ```

2. Set the values under `services.server.environment` in `docker-compose.yml`.

   ```yaml
   services:
     server:
       environment:
         - GITEA__security__SECRET_KEY=[value returned by generate secret SECRET_KEY]
         - GITEA__security__INTERNAL_TOKEN=[value returned by generate secret INTERNAL_TOKEN]
   ```

Keep `SECRET_KEY` across upgrades to retain access to encrypted data.

## Startup

1. Start Gitea with `docker compose up -d`.
2. Check containers with `docker compose ps` and logs with `docker compose logs`.

Run `docker compose down` to remove containers and keep volumes.

## Installation

Complete the wizard at `http://server-ip:3000`. For the MySQL and PostgreSQL examples, use `db` as the database hostname.

> **note**: Set `ROOT_URL` to the URL users visit, including any custom port (`ROOT_URL = http://git.example.com:8080/`).

## Container user

| Variable | Default | Purpose |
| --- | --- | --- |
| `USER` | `git` | Container username |
| `USER_UID` | `1000` | User ID |
| `USER_GID` | `1000` | Group ID |

## Customization

Put [custom files](../administration/customizing-gitea.md) in `/data/gitea`, for example `/data/gitea/public/robots.txt`.
The installer saves settings in `/data/gitea/conf/app.ini`.

## Upgrading

> **warning**: Store data in a volume outside the container to prevent data loss during upgrades.

1. If you pinned a version, update the tag in `docker-compose.yml`.
2. Pull the images with `docker compose pull`.
3. [Stop Gitea and back it up](upgrade-from-gitea.md#backup-for-downgrade).
4. Recreate the container with `docker compose up -d`.

## Environment variables

Gitea applies `app.ini` overrides from `services.server.environment` in `docker-compose.yml` at startup.

- `GITEA__section_name__KEY_NAME=value` sets a value.
- `GITEA__section_name__KEY_NAME__FILE` reads it from a file.

Run `./gitea config edit-ini --help` for details.

For SMTP, set the variables marked `:?` on the host or in a `.env` file beside `docker-compose.yml`.

```yaml
services:
  server:
    environment:
      - GITEA__mailer__ENABLED=true
      - GITEA__mailer__FROM=${GITEA__mailer__FROM:?GITEA__mailer__FROM not set}
      - GITEA__mailer__PROTOCOL=smtps
      - GITEA__mailer__SMTP_ADDR=${GITEA__mailer__SMTP_ADDR:?GITEA__mailer__SMTP_ADDR not set}
      - GITEA__mailer__SMTP_PORT=${GITEA__mailer__SMTP_PORT:?GITEA__mailer__SMTP_PORT not set}
      - GITEA__mailer__USER=${GITEA__mailer__USER:-apikey}
      - GITEA__mailer__PASSWD=${GITEA__mailer__PASSWD:?GITEA__mailer__PASSWD not set}
```

### SSH with multiple IP addresses

1. Set `ListenAddress 192.168.1.1` in the host's `/etc/ssh/sshd_config`.
2. In Compose, map SSH to `"192.168.1.2:22:22"` and bind other published ports to the same Gitea IP.
