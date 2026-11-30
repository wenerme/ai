---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Run Django on Python Workers
title: Django
image: https://developers.cloudflare.com/workers/languages/python/packages/django/og.png?v=e734e3def61aadd0
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/workers/llms.txt
> Use this file to discover all available pages before exploring further.

# Django

[Django ↗︎](https://www.djangoproject.com/) is supported in Python Workers.

Django applications use protocols called the [Web Server Gateway Interface (WSGI) ↗︎](https://peps.python.org/pep-3333/) or [Asynchronous Server Gateway Interface (ASGI) ↗︎](https://asgi.readthedocs.io/en/latest/).

This means that Django never reads from or writes to a socket itself. A WSGI/ASGI application expects to be hooked up to a WSGI/ASGI server, such as [uvicorn ↗︎](https://uvicorn.dev/). The WSGI/ASGI server handles all of the raw sockets on the application’s behalf.

Python Workers provide adaptors for both WSGI and ASGI, so you can choose any based on whether your Django application deploys to WSGI or ASGI.

## Quick start

To get started with Django in Python Workers, follow these steps:

1. Create a Django project using `pywrangler init`:

   ```bash
   uv run pywrangler init django-worker --template https://github.com/cloudflare/python-workers-examples/tree/main/django
   cd django-worker
   ```

2. Run your worker locally:

   ```bash
   uv run pywrangler dev
   ```

## Choose between ASGI and WSGI

Your Django application needs to be served using either ASGI or WSGI. While Python workers is optimized for ASGI, you can still use WSGI which is compatible with Django.

### Serve a WSGI application

Build the application object with `get_wsgi_application()` and pass it to `workers.wsgi.fetch`:

*src/index.pypython*

```python
import os

from django.core.wsgi import get_wsgi_application
from workers import wsgi

# your Django settings module
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "app.settings")

app = get_wsgi_application()

Default = wsgi.entrypoint(app)
```

`wsgi.fetch` takes the application object, the incoming request, and the environment. It exposes your bindings to the application through `scope["env"]`.

### Serve an ASGI application

Build the application object with `get_asgi_application()` and pass it to `workers.asgi.fetch`:

*src/index.pypython*

```python
import os

from django.core.asgi import get_asgi_application
from workers import asgi

# your Django settings module
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "app.settings")

app = get_asgi_application()

Default = asgi.entrypoint(app)
```

`asgi.fetch` takes the application object, the incoming request, and the environment. It exposes your bindings to the application through `scope["env"]`.

## Configure Django settings

### Pass secrets

If you need a secret (like `SECRET_KEY`) in your Django settings, you can read it from a [Worker secret](https://developers.cloudflare.com/workers/configuration/secrets/):

*src/app/settings.pypython*

```python
from workers import env

SECRET_KEY = env.DJANGO_SECRET_KEY
```

Create the secret with `uv run pywrangler secret put DJANGO_SECRET_KEY`.

## Choose a database setup

- **If you need Django's ORM on Python Workers**, use the [`django-cf` backends](#use-cloudflare-storage-as-django-backends) for D1 or SQLite-backed Durable Objects. These backends do not support transactions and have limitations on [ORM expressions and lookups](#sqlite-user-defined-functions-and-orm-lookups).
- **If you need Django's ORM with PostgreSQL**, run Django in a standard Python environment, such as [Cloudflare Containers](https://developers.cloudflare.com/containers/). Use [Django's PostgreSQL settings ↗︎](https://docs.djangoproject.com/en/5.2/ref/databases/#postgresql-notes) to connect without Hyperdrive. This avoids the SQLite function limitations that affect the Django admin's date hierarchy.
- **If you need PostgreSQL from Python Workers without Django's ORM**, query PostgreSQL with [`asyncpg` through Hyperdrive](https://developers.cloudflare.com/hyperdrive/examples/python-workers/). [PlanetScale Postgres](https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/postgres-database-providers/planetscale-postgres/) is one provider option.

Django's built-in PostgreSQL backend does not use `asyncpg`. To use it with `psycopg` on Python Workers, you need a compatible build of `libpq`.

Even with a compatible PostgreSQL driver, Django ORM queries can raise `SynchronousOnlyOperation` under WSGI, and ASGI can fail when Django attempts to start a thread. Do not disable [Django's async-safety checks ↗︎](https://docs.djangoproject.com/en/5.2/topics/async/#async-safety) to work around these PostgreSQL errors.

## Use Cloudflare storage as Django backends

You can use Cloudflare [D1](https://developers.cloudflare.com/d1/) and [Durable Objects](https://developers.cloudflare.com/durable-objects/) as Django database backends. To use them, you need to install the [`django-cf` ↗︎](https://github.com/cloudflare/workers-py/tree/main/packages/django-cf) package.

With `django-cf` 0.2.17, set `DJANGO_ALLOW_ASYNC_UNSAFE=1` before initializing Django in the WSGI examples below. The D1 and Durable Objects backends need this setting to run Django's synchronous ORM in the Worker. It disables Django's async-safety checks for the application. Do not use it as a workaround for other database backends.

Add `django-cf` to your dependencies:

```toml
[project]
dependencies = [
    "django",
    "django-cf",
]
```

### Database backends

`django-cf` provides two SQLite-compatible backends using Cloudflare's D1 and Durable Objects. Both drive the synchronous Django ORM, so serve your application through the WSGI path when you use them.

Transaction support

The D1 and Durable Object backends do not support transactions.

```python
from django.db import transaction

# This will be a no-op, and rollback will not work
@transaction.atomic
def my_view():
    # ...
```

#### D1 backend

To use D1 as a database backend, first setup your D1 database in Wrangler:

```jsonc
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "my-database",
      "database_id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
    }
  ]
}
```

```toml
[[d1_databases]]
binding = "DB"
database_name = "my-database"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

Then, configure the backend in your Django settings:

*src/app/settings.pypython*

```python
DATABASES = {
    "default": {
        "ENGINE": "django_cf.db.backends.d1",
        # should match the binding name in your wrangler.jsonc
        "CLOUDFLARE_BINDING": "DB",
    }
}
```

You are all set. Your Django application now uses D1 as its database backend.

*src/index.pypython*

```python
import os

from django.core.wsgi import get_wsgi_application
from workers import WorkerEntrypoint, wsgi

# your Django settings module
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "app.settings")
os.environ.setdefault("DJANGO_ALLOW_ASYNC_UNSAFE", "1")

application = get_wsgi_application()


class Default(WorkerEntrypoint):
    async def fetch(self, request):
        return await wsgi.fetch(application, request, self.env)
```

#### Durable Objects backend

To use Durable Objects as a database backend, first setup your Durable Objects binding in Wrangler:

```jsonc
{
  "durable_objects": {
    "bindings": [
      {
        "name": "DO_STORAGE",
        "class_name": "DjangoDurableObject"
      }
    ]
  },
  "migrations": [
    {
      "tag": "v1",
      "new_sqlite_classes": ["DjangoDurableObject"]
    }
  ]
}
```

```toml
[[durable_objects.bindings]]
name = "DO_STORAGE"
class_name = "DjangoDurableObject"

[[migrations]]
tag = "v1"
new_sqlite_classes = [ "DjangoDurableObject" ]
```

Then, configure the backend in your Django settings:

*src/app/settings.pypython*

```python
DATABASES = {
    "default": {
        "ENGINE": "django_cf.db.backends.do",
    }
}
```

Then, update your Python worker as follows:

*src/index.pypython*

```python
import os

from django.core.wsgi import get_wsgi_application
from django_cf.db.backends.do.storage import set_storage
from workers import WorkerEntrypoint, DurableObject, wsgi

# your Django settings module
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "app.settings")
os.environ.setdefault("DJANGO_ALLOW_ASYNC_UNSAFE", "1")

application = get_wsgi_application()


class DjangoDurableObject(DurableObject):
    def __init__(self, ctx, env):
        super().__init__(ctx, env)

        # Tell Django to use the Durable Object storage
        set_storage(self.ctx.storage.sql)

    async def fetch(self, request):
        return await wsgi.fetch(application, request, self.env)


class Default(WorkerEntrypoint):
    async def fetch(self, request):
        id = self.env.DO_STORAGE.idFromName("my-do-backend")
        stub = self.env.DO_STORAGE.get(id)
        return await stub.fetch(request)
```

### SQLite user-defined functions and ORM lookups

Django's standard SQLite backend registers Python user-defined functions (UDFs) on its `sqlite3` connection. Django uses these functions for expressions such as `TruncDay` and lookups such as `__regex`.

Neither the [D1 binding](https://developers.cloudflare.com/d1/worker-api/) nor the [Durable Objects SQL API](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/) exposes `sqlite3.Connection.create_function()`. This applies even when Django runs inside the Durable Object and uses `ctx.storage.sql` directly. A [Durable Object RPC method](https://developers.cloudflare.com/durable-objects/best-practices/create-durable-object-stubs-and-send-requests/) can run a query or process its results, but SQLite cannot call that method as a SQL function.

In `django-cf` 0.2.17, the following ORM features fail on both D1 and Durable Objects because the backends do not register the required functions:

- Date and time lookups and expressions: `__month`, `__day`, `__week_day`, `__hour`, `__date`, `Extract*`, `TruncDate`, and `TruncTime`.
- Duration arithmetic, such as `F("start") + timedelta(days=1)` and `F("end") - F("start")`.
- Regular expression lookups: `__regex` and `__iregex`.
- Hash, string, and math functions: `MD5`, `SHA*`, `LPad`, `RPad`, `Repeat`, `Reverse`, `Cot`, `Power`, and `Ceil`.
- Statistical aggregates: `StdDev` and `Variance`.

There is a separate limitation for date expressions that `django-cf` rewrites to use built-in SQLite functions. In 0.2.17, `Trunc*` expressions that use this rewrite and `QuerySet.datetimes()` on a `DateTimeField` with `USE_TZ=True` fail on both backends with `Wrong number of parameter bindings for SQL query.` The rewrite removes two placeholders but still passes their values, and it does not convert the timestamp to the requested time zone.

Lookups that still call unavailable functions can fail with `no such function`. For example, `__regex` uses `REGEXP`, which Django normally registers on its SQLite connection.

These errors reach Python as `pyodide.ffi.JsException`, not Django's `OperationalError`.

When using Django with D1 or Durable Objects:

- **Use timestamp ranges to filter by day.** With `USE_TZ=True`, convert the start of the local day and the start of the next local day separately to UTC. Filter with `timestamp__gte=start_utc` and `timestamp__lt=end_utc`. This filters rows by day; it does not group them by day.
- **Use simpler text lookups when possible.** For a literal prefix or substring match, use `__startswith` or `__contains` if [SQLite's `LIKE` behavior ↗︎](https://docs.djangoproject.com/en/5.2/ref/databases/#substring-matching-and-case-sensitivity) meets your needs. These lookups are case-insensitive for ASCII letters.
- **Test queries on each backend you use.** Start with `uv run pywrangler dev`, then verify against your D1 database or SQLite-backed Durable Object in a deployed test environment. Check the returned values, including around local midnight and daylight saving changes.

The built-in Django admin date list filter already uses range comparisons. Test `date_hierarchy` separately: selecting a date applies a range filter, but building the navigation still uses date truncation.

## Static files

Collect Django's static files into the directory you deploy with [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/). In the Django example project, update the settings as shown below. If you already have entries in `INSTALLED_APPS`, keep them and add `django.contrib.staticfiles`.

*src/hello\_django/settings.pypython*

```python
from pathlib import Path

INSTALLED_APPS = ["django.contrib.staticfiles"]
STATIC_URL = "/static/"
STATICFILES_DIRS = [Path(__file__).resolve().parent / "static"]
STATIC_ROOT = Path(__file__).resolve().parents[2] / "public" / "static"
```

Add a sample stylesheet so the example has a file to collect:

*src/hello\_django/static/example.csscss*

```css
body {
	font-family: system-ui, sans-serif;
}
```

From the project directory, run `collectstatic` before `pywrangler dev` and before deploying. Wrangler fails if the asset directory does not exist. Replace `hello_django.settings` with your settings module if it differs.

```sh
uv run django-admin collectstatic --settings=hello_django.settings --pythonpath=src --noinput
```

Set `assets.directory` to `./public` in your Wrangler configuration. `collectstatic` writes the stylesheet to `public/static/example.css`. Open `/static/example.css` on your local Worker and again on your deployed Worker to verify it is served.

By default, requests that match static assets bypass the Python handler. You do not need to forward these requests through `ASSETS.fetch()`. If your Worker needs to authenticate requests or modify responses for a path, configure [Worker-first routing](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/#run-your-worker-script-first) for that path. Use an [assets binding](https://developers.cloudflare.com/workers/static-assets/binding/#binding) to fetch assets from your Worker code.

Keep collected files out of version control. To regenerate the files before deployment, add `collectstatic` to a [custom build command](https://developers.cloudflare.com/workers/wrangler/custom-builds/).

## More examples

Clone the `cloudflare/python-workers-examples` repository and run Django examples:

- [django ↗︎](https://github.com/cloudflare/python-workers-examples/tree/main/django)
- [django with D1 backend ↗︎](https://github.com/cloudflare/python-workers-examples/tree/main/django-todo-d1)

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/workers/languages/python/packages/django/#page","headline":"Django","description":"Run Django on Python Workers","url":"https://developers.cloudflare.com/workers/languages/python/packages/django/","inLanguage":"en","image":"https://developers.cloudflare.com/workers/languages/python/packages/django/og.png?v=e734e3def61aadd0","dateModified":"2026-11-30","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
