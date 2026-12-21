---
date: "2020-02-09T20:00:00+02:00"
aliases:
  - /en-us/install-with-docker-rootless
---

# Installation with Docker (rootless)

Rootless Gitea uses the built-in SSH server. The [rootful image](with-docker.md) uses OpenSSH and different volumes.
Do not switch by changing `image` alone.

## Basics

1. Create the directories and Compose file.

   ```sh
   mkdir -p gitea/{data,config}
   cd gitea
   touch docker-compose.yml
   ```

2. Save this in `docker-compose.yml`.

   ```yaml
   networks:
     gitea:
       external: false

   services:
     server:
       image: docker.gitea.com/gitea:@dockerVersion@-rootless
       restart: always
       networks:
         - gitea
       volumes:
         - ./data:/var/lib/gitea
         - ./config:/etc/gitea
         - /etc/timezone:/etc/timezone:ro
         - /etc/localtime:/etc/localtime:ro
       ports:
         - "3000:3000"
         - "2222:2222"
   ```

3. Choose `:latest-rootless` (stable), `:28-rootless` (latest 28.x) or `:28.5.0-rootless` (pinned).
   Nightly tags are `:main-nightly-rootless` (development) and `:28-nightly-rootless` (release branch).
4. Give the container user (default `1000:1000`) ownership of both directories to prevent startup errors.

   ```sh
   sudo chown 1000:1000 config/ data/
   ```

5. Use SQLite or add [MySQL or PostgreSQL](with-docker.md#databases).
6. [Set a unique secret key](with-docker.md#installation-secrets) and [start Gitea](with-docker.md#startup).

## Named volumes

Docker manages permissions for named volumes.

```diff
+volumes:
+  gitea-data:
+    driver: local
+  gitea-config:
+    driver: local
+
services:
  server:
    volumes:
-      - ./data:/var/lib/gitea
+      - gitea-data:/var/lib/gitea
-      - ./config:/etc/gitea
+      - gitea-config:/etc/gitea
```

## Custom user

1. Get the UID (`id -u git`) and GID (`id -g git`) on the host.
2. Set [both IDs](https://docs.docker.com/engine/containers/run/#user) in `docker-compose.yml`.

   ```diff
   services:
     server:
   +    user: "1001:1001"
       volumes:
         - ./data:/var/lib/gitea
         - ./config:/etc/gitea
   ```

3. Give this user write access to both directories.
