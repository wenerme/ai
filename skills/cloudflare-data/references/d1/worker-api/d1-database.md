---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Use the D1Database binding to prepare statements, execute queries, batch operations, and dump a D1 database from a Worker.
title: D1 Database
image: https://developers.cloudflare.com/d1/worker-api/d1-database/og.png?v=7da9be65777a1f22
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/d1/llms.txt
> Use this file to discover all available pages before exploring further.

# D1 Database

To interact with your D1 database from your Worker, you need to access it through the environment bindings provided to the Worker (`env`).

```js
async fetch(request, env) {
	// D1 database is 'env.DB', where "DB" is the binding name from your Worker configuration.
}
```

```py
from workers import WorkerEntrypoint

class Default(WorkerEntrypoint):
    async def fetch(self, request):
        # D1 database is 'self.env.DB', where "DB" is the binding name from the Wrangler configuration file.
        pass
```

A D1 binding has the type `D1Database`, and supports a number of methods, as listed below.

Timeouts and cancellation

The D1 binding does not accept a per-query timeout or `AbortSignal`. For guidance on retrying writes, refer to [Timeouts, aborts, and idempotent writes](https://developers.cloudflare.com/d1/best-practices/retry-queries/#timeouts-aborts-and-idempotent-writes).

## Methods

### `prepare()`

Creates a prepared statement without executing it. D1 rejects [SQL transaction control statements](https://developers.cloudflare.com/d1/sql-api/sql-statements/#transactions) when you execute the statement, not when you call `prepare()`.

```js
const someVariable = `Bs Beverages`;
const stmt = env.DB.prepare("SELECT * FROM Customers WHERE CompanyName = ?").bind(someVariable);
```

```py
some_variable = "Bs Beverages"
stmt = self.env.DB.prepare("SELECT * FROM Customers WHERE CompanyName = ?").bind(some_variable)
```

#### Parameters

- `query`: `String` Required
  - The SQL query you wish to execute on the database.

#### Return values

- `D1PreparedStatement`: `Object`
  - An object which only contains methods. Refer to [Prepared statement methods](https://developers.cloudflare.com/d1/worker-api/prepared-statements/).

#### Guidance

You can use the `bind` method to dynamically bind a value into the query statement, as shown below.

- Example of a static statement without using `bind`:

  ```js
  const stmt = db
  	.prepare("SELECT * FROM Customers WHERE CompanyName = 'Alfreds Futterkiste' AND CustomerId = 1")
  ```

  ```py
  stmt = db.prepare("SELECT * FROM Customers WHERE CompanyName = 'Alfreds Futterkiste' AND CustomerId = 1")
  ```

- Example of an ordered statement using `bind`:

  ```js
  const stmt = db
  	.prepare("SELECT * FROM Customers WHERE CompanyName = ? AND CustomerId = ?")
  	.bind("Alfreds Futterkiste", 1);
  ```

  ```py
  stmt = db.prepare("SELECT * FROM Customers WHERE CompanyName = ? AND CustomerId = ?").bind("Alfreds Futterkiste", 1)
  ```

Refer to the [`bind` method documentation](https://developers.cloudflare.com/d1/worker-api/prepared-statements/#bind) for more information.

### `batch()`

Sends multiple SQL statements in one call to D1, reducing network round trips. D1 runs the statements in order in one [SQLite transaction ↗︎](https://www.sqlite.org/lang_transaction.html) and commits them together. If a statement fails or D1 cannot commit the transaction, none of the changes in the batch take effect.

D1 manages the transaction for you. Do not include [SQL transaction control statements](https://developers.cloudflare.com/d1/sql-api/sql-statements/#transactions) in a batch.

To send batch statements, provide `D1Database::batch` a list of prepared statements and get the results in the same order.

```js
const companyName1 = `Bs Beverages`;
const companyName2 = `Around the Horn`;
const stmt = env.DB.prepare(`SELECT * FROM Customers WHERE CompanyName = ?`);
const batchResult = await env.DB.batch([
	stmt.bind(companyName1),
	stmt.bind(companyName2)
]);
```

```py
company_name1 = "Bs Beverages"
company_name2 = "Around the Horn"
stmt = self.env.DB.prepare("SELECT * FROM Customers WHERE CompanyName = ?")
batch_result = await self.env.DB.batch([
    stmt.bind(company_name1),
    stmt.bind(company_name2),
])
```

#### Parameters

- `statements`: `Array`
  - An array of [`D1PreparedStatement`](#prepare)s.

#### Return values

- `results`: `Array`
  - An array of `D1Result` objects containing the results of the [`D1Database::prepare`](#prepare) statements. Each object is in the array position corresponding to the array position of the initial [`D1Database::prepare`](#prepare) statement within the `statements`.
  - Refer to [`D1Result`](https://developers.cloudflare.com/d1/worker-api/return-object/#d1result) for more information about this object.

<details>

<summary>

Example of return values

</summary>

```js
const companyName1 = `Bs Beverages`;
const companyName2 = `Around the Horn`;
const stmt = await env.DB.batch([
	env.DB.prepare(`SELECT * FROM Customers WHERE CompanyName = ?`).bind(companyName1),
	env.DB.prepare(`SELECT * FROM Customers WHERE CompanyName = ?`).bind(companyName2)
]);
return Response.json(stmt)
```

```py
from workers import Response

company_name1 = "Bs Beverages"
company_name2 = "Around the Horn"
stmt = await self.env.DB.batch([
    self.env.DB.prepare("SELECT * FROM Customers WHERE CompanyName = ?").bind(company_name1),
    self.env.DB.prepare("SELECT * FROM Customers WHERE CompanyName = ?").bind(company_name2),
])
return Response.json(stmt)
```

```json
[
  {
    "success": true,
    "meta": {
      "served_by": "miniflare.db",
      "duration": 0,
      "changes": 0,
      "last_row_id": 0,
      "changed_db": false,
      "size_after": 8192,
      "rows_read": 4,
      "rows_written": 0
    },
    "results": [
      {
        "CustomerId": 11,
        "CompanyName": "Bs Beverages",
        "ContactName": "Victoria Ashworth"
      },
      {
        "CustomerId": 13,
        "CompanyName": "Bs Beverages",
        "ContactName": "Random Name"
      }
    ]
  },
  {
    "success": true,
    "meta": {
      "served_by": "miniflare.db",
      "duration": 0,
      "changes": 0,
      "last_row_id": 0,
      "changed_db": false,
      "size_after": 8192,
      "rows_read": 4,
      "rows_written": 0
    },
    "results": [
      {
        "CustomerId": 4,
        "CompanyName": "Around the Horn",
        "ContactName": "Thomas Hardy"
      }
    ]
  }
]
```

```js
console.log(stmt[1].results);
```

```py
print(stmt[1].results.to_py())
```

```json
[
  {
    "CustomerId": 4,
    "CompanyName": "Around the Horn",
    "ContactName": "Thomas Hardy"
  }
]
```

</details>

#### Guidance

- You can construct batches reusing the same prepared statement:

  ```js
  const companyName1 = `Bs Beverages`;
  const companyName2 = `Around the Horn`;
  const stmt = env.DB.prepare(`SELECT * FROM Customers WHERE CompanyName = ?`);
  const batchResult = await env.DB.batch([
  	stmt.bind(companyName1),
  	stmt.bind(companyName2)
  ]);
  return Response.json(batchResult);
  ```

  ```py
  from workers import Response

  company_name1 = "Bs Beverages"
  company_name2 = "Around the Horn"
  stmt = self.env.DB.prepare("SELECT * FROM Customers WHERE CompanyName = ?")
  batch_result = await self.env.DB.batch([
      stmt.bind(company_name1),
      stmt.bind(company_name2),
  ])
  return Response.json(batch_result)
  ```

#### Multi-write atomic `batch()`

Use `env.DB.batch([...])` when multiple dependent writes must commit or roll back together.

This example inserts an order, writes a ledger entry, and debits an account in one `batch()` call. It uses whole credits and assumes `orders.account_id` references `accounts(id)` and `accounts.balance` uses `INTEGER NOT NULL CHECK (balance >= 0)`. If the account does not exist or the debit would make its balance negative, a constraint fails and D1 rolls back the batch.

```js
async function placeOrder(env, orderId, accountId, amount) {
	if (!Number.isSafeInteger(amount) || amount <= 0) {
		return Response.json(
			{ error: "Amount must be a positive safe integer" },
			{ status: 400 },
		);
	}

	const results = await env.DB.batch([
		env.DB.prepare(
			"INSERT INTO orders (id, account_id, amount) VALUES (?, ?, ?)",
		).bind(orderId, accountId, amount),
		env.DB.prepare(
			"INSERT INTO ledger (order_id, account_id, delta) VALUES (?, ?, ?)",
		).bind(orderId, accountId, -amount),
		env.DB.prepare(
			"UPDATE accounts SET balance = balance - ? WHERE id = ?",
		).bind(amount, accountId),
	]);

	return Response.json({ ok: true, results });
}
```

```ts
export interface Env {
	DB: D1Database;
}

async function placeOrder(
	env: Env,
	orderId: string,
	accountId: string,
	amount: number,
): Promise<Response> {
	if (!Number.isSafeInteger(amount) || amount <= 0) {
		return Response.json(
			{ error: "Amount must be a positive safe integer" },
			{ status: 400 },
		);
	}

	const results = await env.DB.batch([
		env.DB.prepare(
			"INSERT INTO orders (id, account_id, amount) VALUES (?, ?, ?)",
		).bind(orderId, accountId, amount),
		env.DB.prepare(
			"INSERT INTO ledger (order_id, account_id, delta) VALUES (?, ?, ?)",
		).bind(orderId, accountId, -amount),
		env.DB.prepare(
			"UPDATE accounts SET balance = balance - ? WHERE id = ?",
		).bind(amount, accountId),
	]);

	return Response.json({ ok: true, results });
}
```

An `UPDATE` whose `WHERE` clause matches no rows still succeeds. It does not cause D1 to roll back the batch. To check a condition and update a row in one statement, refer to [Conditional atomic updates](https://developers.cloudflare.com/d1/best-practices/query-d1/#conditional-atomic-updates).

### `exec()`

Executes one or more queries directly without prepared statements or parameter bindings.

```js
const returnValue = await env.DB.exec(`SELECT * FROM Customers WHERE CompanyName = "Bs Beverages"`);
```

```py
return_value = await self.env.DB.exec('SELECT * FROM Customers WHERE CompanyName = "Bs Beverages"')
```

#### Parameters

- `query`: `String` Required
  - The SQL query statement without parameter binding.

#### Return values

- `D1ExecResult`: `Object`
  - The `count` property contains the number of executed queries.
  - The `duration` property contains the duration of operation in milliseconds.
    - Refer to [`D1ExecResult`](https://developers.cloudflare.com/d1/worker-api/return-object/#d1execresult) for more information.

<details>

<summary>

Example of return values

</summary>

```js
const returnValue = await env.DB.exec(`SELECT * FROM Customers WHERE CompanyName = "Bs Beverages"`);
return Response.json(returnValue);
```

```py
from workers import Response

return_value = await self.env.DB.exec('SELECT * FROM Customers WHERE CompanyName = "Bs Beverages"')
return Response.json(return_value)
```

```json
{
  "count": 1,
  "duration": 1
}
```

</details>

#### Guidance

- If an error occurs, an exception is thrown with the query and error messages, execution stops and further statements are not executed. Refer to [Errors](https://developers.cloudflare.com/d1/observability/debug-d1/#error-list) to learn more.
- This method can have poorer performance (prepared statements can be reused in some cases) and, more importantly, is less safe.
- Only use this method for maintenance and one-shot tasks (for example, migration jobs).
- The input can be one or multiple queries separated by `\n`.
- Do not include [SQL transaction control statements](https://developers.cloudflare.com/d1/sql-api/sql-statements/#transactions). D1 rejects them when you call `exec()`.

### `dump`

Caution

This API only works on databases created during D1's alpha period. Check which version your database uses with `cf d1 get <DATABASE_ID> --fields version` or `wrangler d1 info <DATABASE_NAME>`.

Dumps the entire D1 database to an SQLite compatible file inside an ArrayBuffer.

```js
const dump = await db.dump();
return new Response(dump, {
	status: 200,
	headers: {
		"Content-Type": "application/octet-stream",
	},
});
```

```py
from workers import Response

dump = await db.dump()
return Response(dump, status=200, headers={"Content-Type": "application/octet-stream"})
```

#### Parameters

- None.

#### Return values

- None.

### `withSession()`

Starts a D1 session which maintains sequential consistency among queries executed on the returned `D1DatabaseSession` object.

```js
const session = env.DB.withSession("<parameter>");
```

```py
session = self.env.DB.withSession("<parameter>")
```

#### Parameters

- `first-primary`: `String`Optional
  - Directs the first query in the Session (whether read or write) to the primary database instance. Use this option if you need to start the Session with the most up-to-date data from the primary database instance.
  - Subsequent queries in the Session may use read replicas.
  - Subsequent queries in the Session have sequential consistency.
- `first-unconstrained`: `String`Optional
  - Directs the first query in the Session (whether read or write) to any database instance. Use this option if you do not need to start the Session with the most up-to-date data, and wish to prioritize minimizing query latency from the very start of the Session.
  - Subsequent queries in the Session have sequential consistency.
  - This is the default behavior when no parameter is provided.
- `bookmark`: `String`Optional
  - A [`bookmark`](https://developers.cloudflare.com/d1/reference/time-travel/#bookmarks) from a previous D1 Session. This allows you to start a new Session from at least the provided `bookmark`.
  - Subsequent queries in the Session have sequential consistency.

#### Return values

- `D1DatabaseSession`: `Object`
  - An object which contains the methods [`prepare()`](https://developers.cloudflare.com/d1/worker-api/d1-database#prepare) and [`batch()`](https://developers.cloudflare.com/d1/worker-api/d1-database#batch) similar to `D1Database`, along with the additional [`getBookmark`](https://developers.cloudflare.com/d1/worker-api/d1-database#getbookmark) method.

#### Guidance

- To use read replication, you have to use the D1 Sessions API, otherwise all queries will continue to be executed only by the primary database.
- You can return the last encountered `bookmark` for a given Session using [`session.getBookmark()`](https://developers.cloudflare.com/d1/worker-api/d1-database/#getbookmark).

## `D1DatabaseSession` methods

### `getBookmark`

Retrieves the latest `bookmark` from the D1 Session.

```js
const session = env.DB.withSession("first-primary");
const result = await session
	.prepare(`SELECT * FROM Customers WHERE CompanyName = 'Bs Beverages'`)
	.run()
const { bookmark } = session.getBookmark();
	return bookmark;
```

```py
session = self.env.DB.withSession("first-primary")
result = await session.prepare(
    "SELECT * FROM Customers WHERE CompanyName = 'Bs Beverages'"
).run()

bookmark = session.getBookmark()
```

#### Parameters

- None

#### Return values

- `bookmark`: `String | null`
  - A [`bookmark`](https://developers.cloudflare.com/d1/reference/time-travel/#bookmarks) which identifies the latest version of the database seen by the last query executed within the Session.
  - Returns `null` if no query is executed within a Session.

### `prepare()`

This method is equivalent to [`D1Database::prepare`](https://developers.cloudflare.com/d1/worker-api/d1-database/#prepare).

### `batch()`

This method is equivalent to [`D1Database::batch`](https://developers.cloudflare.com/d1/worker-api/d1-database/#batch).

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/d1/worker-api/d1-database/#page","headline":"D1 Database","description":"Use the D1Database binding to prepare statements, execute queries, batch operations, and dump a D1 database from a Worker.","url":"https://developers.cloudflare.com/d1/worker-api/d1-database/","inLanguage":"en","image":"https://developers.cloudflare.com/d1/worker-api/d1-database/og.png?v=7da9be65777a1f22","dateModified":"2026-12-08","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
