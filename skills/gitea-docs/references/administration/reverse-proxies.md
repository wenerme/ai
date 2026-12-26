---
date: "2018-05-22T11:00:00+00:00"
aliases:
  - /en-us/reverse-proxies
---

# Reverse Proxies

## General configuration

1. Set `[server] ROOT_URL` in `app.ini` to your public URL, for example `ROOT_URL = https://git.example.com/`.
2. Forward requests to `http://gitea:3000` without decoding the URI.
3. Pass the original `Host` and scheme (`X-Forwarded-Proto`).
4. Overwrite `X-Real-IP` with the client's IP. To log the port in Nginx, add `proxy_set_header X-Real-Port $remote_port;`.
5. For HTTPS, serve the certificate with all intermediates.
6. For WebSockets at `/-/ws`, use HTTP/1.1 and forward `Upgrade` and `Connection`.

### Use a sub-path

1. Include the sub-path in `[server] ROOT_URL = https://common.example.com/gitea/`.
2. Strip the prefix when forwarding `/gitea/foo` to `http://gitea:3000/foo`.
3. For the container registry, forward `/v2` to `http://gitea:3000/v2`.
4. For browser sign-in with Git Credential Manager or git-credential-oauth, redirect `/login/oauth/` to `/gitea/login/oauth/` with status 308.

If you cannot add this redirect, set the endpoints for Git Credential Manager on each client:

```bash
git config --global credential.https://common.example.com.oauthAuthorizeEndpoint https://common.example.com/gitea/login/oauth/authorize
git config --global credential.https://common.example.com.oauthTokenEndpoint https://common.example.com/gitea/login/oauth/access_token
```

### Build static files

To serve static files from Nginx, Apache or a CDN, build `public/` from the Gitea source.

1. Install [Node.js](https://nodejs.org/en/download/), [pnpm](https://pnpm.io/installation) and `make`.
2. Download the source to `/path/to/gitea/` and run `make frontend` there.

## Nginx

Add this `server` block inside `http` in `nginx.conf`.
Increase `client_max_body_size` for uploads that fail with HTTP 413.

```nginx
server {
    location / {
        client_max_body_size 512M;
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Connection $http_connection;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Nginx with a sub-path

Set `[server] ROOT_URL = http://git.example.com/gitea/`.

```nginx
server {
    location /login/oauth/ {
        return 308 /gitea$request_uri;
    }

    location ~ ^/(gitea|v2)($|/) {
        client_max_body_size 512M;
        rewrite ^ $request_uri;
        rewrite ^/(gitea($|/))?(.*) /$3 break;
        proxy_pass http://127.0.0.1:3000$uri;
        proxy_http_version 1.1;
        proxy_set_header Connection $http_connection;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## Serve static files with Nginx

[Build the static files](#build-static-files). Keep the [Nginx proxy directives](#nginx) in `location /`.

### Single node and single domain

Set `[server] STATIC_URL_PREFIX = /_/static`.

```nginx
server {
    listen 80;
    server_name git.example.com;

    location /_/static/assets/ {
        alias /path/to/gitea/public/assets/;
    }

    location / {
        proxy_pass http://localhost:3000;
    }
}
```

### Two nodes and two domains

Set `[server] STATIC_URL_PREFIX = http://cdn.example.com/gitea` on the application server.

```nginx
server {
    listen 80;
    server_name git.example.com;

    location / {
        proxy_pass http://localhost:3000;
    }
}
```

Serve the files on the CDN host.

```nginx
server {
    listen 80;
    server_name cdn.example.com;

    location /gitea/ {
        alias /path/to/gitea/public/;
    }

    location / {
        return 404;
    }
}
```

## Nginx Proxy Manager

1. Enable **Websockets Support** on the proxy host. A duplicate `proxy_http_version` prevents startup.
2. Add only this directive to the `/` custom location. Avoid duplicating [default headers](https://github.com/NginxProxyManager/nginx-proxy-manager/blob/master/docker/rootfs/etc/nginx/conf.d/include/proxy.conf) like `proxy_set_header Host $host`.

```nginx
client_max_body_size 512M;
```

## Apache HTTPD

```apacheconf
<VirtualHost *:80>
    ProxyPreserveHost On
    ProxyRequests off
    AllowEncodedSlashes NoDecode
    ProxyPass / http://localhost:3000/ nocanon upgrade=websocket
    RequestHeader set X-Real-IP "expr=%{REMOTE_ADDR}"
    RequestHeader set "X-Forwarded-Proto" expr=%{REQUEST_SCHEME}
</VirtualHost>
```

> **note**: Enable `proxy`, `proxy_http` and `headers`.
On versions older than [2.4.47](https://httpd.apache.org/docs/2.4/mod/mod_proxy.html#wsupgrade), remove `upgrade=websocket` or Apache fails to start.

For Let's Encrypt webroot validation, put `ProxyPass /.well-known !` before other `ProxyPass` directives.

## Apache HTTPD with a sub-path

Set `[server] ROOT_URL = http://git.example.com/git/`. Omit trailing slashes in `ProxyPass`.

```apacheconf
<VirtualHost *:80>
    <Proxy *>
        Require all granted
    </Proxy>
    AllowEncodedSlashes NoDecode
    Redirect 308 /login/oauth/ /git/login/oauth/
    ProxyPass /git http://localhost:3000 nocanon upgrade=websocket
    ProxyPreserveHost On
    RequestHeader set X-Real-IP "expr=%{REMOTE_ADDR}"
    RequestHeader set "X-Forwarded-Proto" expr=%{REQUEST_SCHEME}
</VirtualHost>
```

> **note**: Follow the [Apache HTTPD requirements](#apache-httpd) and enable `authz_core` and `alias`.

## Serve static files with Apache HTTPD

[Build the static files](#build-static-files) and set `[server] STATIC_URL_PREFIX = /_/static`.

```apacheconf
<VirtualHost *:80>
    <Proxy *>
        Require all granted
    </Proxy>

    ProxyPass /_/static/ !
    Alias /_/static/ /path/to/gitea/public/
    <Directory /path/to/gitea/public/>
        Options FollowSymlinks
        AllowOverride None
        Require all granted
    </Directory>

    AllowEncodedSlashes NoDecode
    ProxyPass / http://localhost:3000/ nocanon upgrade=websocket
    ProxyPreserveHost On
    RequestHeader set X-Real-IP "expr=%{REMOTE_ADDR}"
    RequestHeader set "X-Forwarded-Proto" expr=%{REQUEST_SCHEME}
</VirtualHost>
```

> **note**: Follow the [Apache HTTPD requirements](#apache-httpd) and enable `authz_core` and `alias`.

## Caddy

Add this block to your `Caddyfile`.

```
git.example.com {
    reverse_proxy localhost:3000 {
        header_up X-Real-IP {remote_host}
    }
}
```

## Caddy with a sub-path

Set `[server] ROOT_URL = https://git.example.com/git/`.

```
git.example.com {
    redir /login/oauth/* /git{uri} 308
    route /git/* {
        uri strip_prefix /git
        reverse_proxy localhost:3000 {
            header_up X-Real-IP {remote_host}
        }
    }
}
```

## IIS

1. Create an empty IIS site named `Gitea Proxy`.
2. Install [URL Rewrite](https://techcommunity.microsoft.com/t5/iis-support-blog/setup-iis-with-url-rewrite-as-a-reverse-proxy-for-real-world/ba-p/846222#M343), [Application Request Routing (ARR)](https://www.iis.net/downloads/microsoft/application-request-routing) and the **WebSocket Protocol** Windows feature.
3. In IIS Manager, open **Gitea Proxy → URL Rewrite → Add Rule → Reverse Proxy Rule**.
4. Under **Inbound Rules**, enter Gitea's address (`127.0.0.1:3000`) and enable **SSL Offloading**.
5. Under **Outbound Rules**, enable **Rewrite the domain names of the links in HTTP response**. Set **From** to `127.0.0.1:3000` and **To** to `git.example.com`.
6. Select the server. Under **Application Request Routing Cache → Server Proxy Settings**, disable **Reverse rewrite host in response headers**.
7. Update `web.config` with your internal address and public hostname.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
    <system.web>
        <httpRuntime requestPathInvalidCharacters="" />
    </system.web>
    <system.webServer>
        <security>
          <requestFiltering>
            <hiddenSegments>
              <clear />
            </hiddenSegments>
            <denyUrlSequences>
              <clear />
            </denyUrlSequences>
            <fileExtensions allowUnlisted="true">
              <clear />
            </fileExtensions>
          </requestFiltering>
        </security>
        <rewrite>
            <rules useOriginalURLEncoding="false">
                <rule name="ReverseProxyInboundRule1" stopProcessing="true">
                    <match url="(.*)" />
                    <action type="Rewrite" url="http://127.0.0.1:3000{UNENCODED_URL}" />
                    <serverVariables>
                        <set name="HTTP_X_ORIGINAL_ACCEPT_ENCODING" value="{HTTP_ACCEPT_ENCODING}" />
                        <set name="HTTP_ACCEPT_ENCODING" value="" />
                    </serverVariables>
                </rule>
            </rules>
            <outboundRules>
                <rule name="ReverseProxyOutboundRule1" preCondition="ResponseIsHtml1">
                    <match filterByTags="A, Form, Img" pattern="^http(s)?://127.0.0.1:3000/(.*)" />
                    <action type="Rewrite" value="http{R:1}://git.example.com/{R:2}" />
                </rule>
                <rule name="RestoreAcceptEncoding" preCondition="NeedsRestoringAcceptEncoding">
                    <match serverVariable="HTTP_ACCEPT_ENCODING" pattern="^(.*)" />
                    <action type="Rewrite" value="{HTTP_X_ORIGINAL_ACCEPT_ENCODING}" />
                </rule>
                <preConditions>
                    <preCondition name="ResponseIsHtml1">
                        <add input="{RESPONSE_CONTENT_TYPE}" pattern="^text/html" />
                    </preCondition>
                    <preCondition name="NeedsRestoringAcceptEncoding">
                        <add input="{HTTP_X_ORIGINAL_ACCEPT_ENCODING}" pattern=".+" />
                    </preCondition>
                </preConditions>
            </outboundRules>
        </rewrite>
        <urlCompression doDynamicCompression="true" />
        <handlers>
          <clear />
          <add name="StaticFile" path="*" verb="*" modules="StaticFileModule,DefaultDocumentModule,DirectoryListingModule" resourceType="Either" requireAccess="Read" />
        </handlers>
        <staticContent>
          <clear />
          <mimeMap fileExtension="*" mimeType="application/octet-stream" />
        </staticContent>
    </system.webServer>
</configuration>
```

## HAProxy

```
frontend http-in
    acl acl_gitea hdr(host) -i gitea.example.com
    use_backend gitea if acl_gitea

backend gitea
    http-request set-header X-Forwarded-Proto %[ssl_fc,iif(https,http)]
    http-request set-header X-Real-IP %[src]
    server gitea localhost:3000 check
```

## HAProxy with a sub-path

Set `[server] ROOT_URL = http://example.com/gitea/`.

```
frontend http-in
    http-request redirect prefix /gitea code 308 if { path_beg /login/oauth/ }
    acl acl_gitea path_beg /gitea
    use_backend gitea if acl_gitea

backend gitea
    http-request set-header X-Forwarded-Proto %[ssl_fc,iif(https,http)]
    http-request set-header X-Real-IP %[src]
    http-request replace-path /gitea\/?(.*) \/\1
    server gitea localhost:3000 check
```

## Traefik

With the Docker provider, add these labels to `docker-compose.yaml`. Terminate HTTPS at Traefik.

```yaml
gitea:
  image: docker.io/gitea/gitea
  labels:
    - "traefik.enable=true"
    - "traefik.http.routers.gitea.rule=Host(`example.com`)"
    - "traefik.http.services.gitea-websecure.loadbalancer.server.port=3000"
```

## Traefik with a sub-path

Set `[server] ROOT_URL = https://example.com/gitea/`.

```yaml
gitea:
  image: docker.io/gitea/gitea
  labels:
    - "traefik.enable=true"
    - "traefik.http.routers.gitea.rule=Host(`example.com`) && PathPrefix(`/gitea`)"
    - "traefik.http.services.gitea-websecure.loadbalancer.server.port=3000"
    - "traefik.http.middlewares.gitea-stripprefix.stripprefix.prefixes=/gitea"
    - "traefik.http.routers.gitea.middlewares=gitea-stripprefix"
    - "traefik.http.routers.gitea-oauth.rule=Host(`example.com`) && PathPrefix(`/login/oauth/`)"
    - "traefik.http.routers.gitea-oauth.middlewares=gitea-oauth"
    - "traefik.http.middlewares.gitea-oauth.redirectregex.regex=^(https?://[^/]+)(/login/oauth/.*)"
    - "traefik.http.middlewares.gitea-oauth.redirectregex.replacement=$${1}/gitea$${2}"
    - "traefik.http.middlewares.gitea-oauth.redirectregex.permanent=true"
```
