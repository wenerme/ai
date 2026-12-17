---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://developers.cloudflare.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
description: Manage Artifacts repos and tokens over HTTP.
title: REST API
image: https://developers.cloudflare.com/artifacts/api/rest-api/og.png?v=203efb725994f626
---

[Skip to content](#main-content)

> Documentation Index
> Fetch the complete documentation index at: https://developers.cloudflare.com/artifacts/llms.txt
> Use this file to discover all available pages before exploring further.

# REST API

Use the Artifacts REST API to manage repos, remotes, forks, imports, and tokens from external systems.

Review [Namespaces](https://developers.cloudflare.com/artifacts/concepts/namespaces/) first, then choose the namespace name you will use in these API paths.

## Base URL and authentication

Artifacts REST routes use this base path:

```txt
https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/artifacts/namespaces/$ARTIFACTS_NAMESPACE
```

Requests use Bearer authentication:

```txt
Authorization: Bearer $CLOUDFLARE_API_TOKEN
```

Route paths below are shown relative to `/accounts/$ACCOUNT_ID`. Curl examples use `ARTIFACTS_BASE_URL` or `ARTIFACTS_ACCOUNT_BASE_URL` to keep commands shorter.

Token types

Cloudflare API tokens authenticate REST control-plane routes. Repo tokens authenticate Git operations against the returned `remote` URL and read-only browser requests to the [`/content` routes](#browser-and-cors-access).

The following examples assume:

```sh
export ACCOUNT_ID="<YOUR_ACCOUNT_ID>"
export ARTIFACTS_NAMESPACE="default"
export ARTIFACTS_REPO="starter-repo"
export CLOUDFLARE_API_TOKEN="<YOUR_API_TOKEN>"
export ARTIFACTS_BASE_URL="https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/artifacts/namespaces/$ARTIFACTS_NAMESPACE"
export ARTIFACTS_ACCOUNT_BASE_URL="https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/artifacts"
```

All JSON responses use the standard Cloudflare v4 envelope:

```json
{
	"result": {},
	"success": true,
	"errors": [],
	"messages": []
}
```

Successful blob, file, and raw responses return file bytes directly instead of JSON. For example, `GET /artifacts/namespaces/:namespace/repos/:name/file?ref=main&path=README.md` returns the contents of `README.md` with `Content-Type: application/octet-stream`. Error responses still use the standard envelope:

```json
{
	"result": null,
	"success": false,
	"errors": [
		{
			"code": 10200,
			"message": "File not found"
		}
	],
	"messages": []
}
```

Returned repo tokens are secrets. Do not log them or store them in long-lived remotes unless your workflow requires it.

## Shared types

```ts
export type NamespaceName = string;
export type Jurisdiction = "unrestricted" | "eu" | "us" | "fedramp";
export type RepoName = string;
export type BranchName = string;
export type Scope = "read" | "write";
export type TokenState = "active" | "expired" | "revoked";
export type ArtifactToken = string;
export type Cursor = string;
export type RepoSortField =
	| "created_at"
	| "updated_at"
	| "last_push_at"
	| "name";
export type SortDirection = "asc" | "desc";

export interface ApiError {
	code: number;
	message: string;
	documentation_url?: string;
	source?: {
		pointer?: string;
	};
}

export interface CursorResultInfo {
	cursor: string;
	per_page: number;
	count: number;
}

export interface OffsetResultInfo {
	page: number;
	per_page: number;
	total_pages: number;
	count: number;
	total_count: number;
}

export type ResultInfo = CursorResultInfo | OffsetResultInfo;

export interface ApiEnvelope<T> {
	result: T | null;
	success: boolean;
	errors: ApiError[];
	messages: ApiError[];
	result_info?: ResultInfo;
}

export interface RepoInfo {
	id: string;
	name: RepoName;
	description: string | null;
	default_branch: string;
	created_at: string;
	updated_at: string;
	last_push_at: string | null;
	source: string | null;
	read_only: boolean;
}

export interface RepoWithRemote extends RepoInfo {
	remote: string;
}

export interface TokenInfo {
	id: string;
	scope: Scope;
	state: TokenState;
	created_at: string;
	expires_at: string;
}
```

## Namespaces

### Create a namespace

Route: `POST /artifacts/namespaces`

Use the account-level base URL.

Request body:

- `namespace` `NamespaceName` required
- `jurisdiction` `"unrestricted" | "eu" | "us" | "fedramp"` optional (default: unrestricted)

```bash
curl --request POST "$ARTIFACTS_ACCOUNT_BASE_URL/namespaces" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "namespace": "my-eu-namespace",
    "jurisdiction": "eu"
  }'
```

The jurisdiction applies to every repo in the namespace and cannot be changed after creation. If you omit `jurisdiction`, Artifacts creates an unrestricted namespace.

For more information, refer to [Data localization](https://developers.cloudflare.com/artifacts/guides/data-localization/).

### List namespaces

Route: `GET /artifacts/namespaces?limit=&cursor=`

Use the account-level base URL.

```sh
curl "$ARTIFACTS_ACCOUNT_BASE_URL/namespaces?limit=20" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

### Get a namespace

Route: `GET /artifacts/namespaces/:namespace`

```sh
curl "$ARTIFACTS_ACCOUNT_BASE_URL/namespaces/$ARTIFACTS_NAMESPACE" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

### Delete a namespace

Route: `DELETE /artifacts/namespaces/:namespace`

The namespace must be empty before you delete it.

```sh
curl --request DELETE "$ARTIFACTS_ACCOUNT_BASE_URL/namespaces/$ARTIFACTS_NAMESPACE" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

The API returns the following response status codes:

| Status | Description |
| --- | --- |
| `204` | Namespace deleted. |
| `404` | Namespace is missing or already deleted. |
| `409` | Namespace contains repositories, or activation or deletion is in progress. |

## Repos

### Create a repo

Route: `POST /artifacts/namespaces/:namespace/repos`

Request body:

- `name` `RepoName` required
- `description` `string` optional
- `default_branch` `BranchName` optional
- `read_only` `boolean` optional

Response type:

```ts
export interface CreateRepoRequest {
	name: RepoName;
	description?: string;
	default_branch?: BranchName;
	read_only?: boolean;
}

export interface CreateRepoResult {
	id: string;
	name: RepoName;
	description: string | null;
	default_branch: string;
	remote: string;
	token: ArtifactToken;
}

export type CreateRepoResponse = ApiEnvelope<CreateRepoResult>;
```

```bash
curl --request POST "$ARTIFACTS_BASE_URL/repos" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "name": "starter-repo",
    "description": "Repository for automation experiments",
    "default_branch": "main",
    "read_only": false
  }'
```

```json
{
	"result": {
		"id": "repo_123",
		"name": "starter-repo",
		"description": "Repository for automation experiments",
		"default_branch": "main",
		"remote": "https://<ACCOUNT_ID>.artifacts.cloudflare.net/git/default/starter-repo.git",
		"token": "art_v2_x_0123456789abcdef0123456789abcdef01234567?expires=1760000000"
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

Create, fork, and import responses return the token string only. The token encodes its expiry directly in the `?expires=` suffix. The separate `POST /tokens` route also returns `expires_at` alongside the plaintext token.

### List repos

Route: `GET /artifacts/namespaces/:namespace/repos?limit=&cursor=&search=&sort=&direction=`

Query parameters:

- `limit` `number` optional (default: 50, max: 200)
- `cursor` `Cursor` optional
- `search` `string` optional
- `sort` `"created_at" | "updated_at" | "last_push_at" | "name"` optional (default: "created\_at")
- `direction` `"asc" | "desc"` optional (default: "desc")

Response type:

```ts
export interface ListReposQuery {
	limit?: number;
	cursor?: Cursor;
	search?: string;
	sort?: RepoSortField;
	direction?: SortDirection;
}

export type ListReposResponse = ApiEnvelope<RepoWithRemote[]>;
```

```bash
curl "$ARTIFACTS_BASE_URL/repos?limit=20&sort=updated_at&direction=desc" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": [
		{
			"id": "repo_123",
			"name": "starter-repo",
			"description": "Repository for automation experiments",
			"default_branch": "main",
			"created_at": "<ISO_TIMESTAMP>",
			"updated_at": "<ISO_TIMESTAMP>",
			"last_push_at": "<ISO_TIMESTAMP>",
			"source": null,
			"read_only": false,
			"remote": "https://<ACCOUNT_ID>.artifacts.cloudflare.net/git/default/starter-repo.git"
		}
	],
	"success": true,
	"errors": [],
	"messages": [],
	"result_info": {
		"cursor": "next-cursor",
		"per_page": 20,
		"count": 1
	}
}
```

### Get a repo

Route: `GET /artifacts/namespaces/:namespace/repos/:name`

Response type:

```ts
export type GetRepoResponse = ApiEnvelope<RepoWithRemote>;
```

```bash
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": {
		"id": "repo_123",
		"name": "starter-repo",
		"description": "Repository for automation experiments",
		"default_branch": "main",
		"created_at": "<ISO_TIMESTAMP>",
		"updated_at": "<ISO_TIMESTAMP>",
		"last_push_at": "<ISO_TIMESTAMP>",
		"source": null,
		"read_only": false,
		"remote": "https://<ACCOUNT_ID>.artifacts.cloudflare.net/git/default/starter-repo.git"
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

### Delete a repo

Route: `DELETE /artifacts/namespaces/:namespace/repos/:name`

This route returns `202 Accepted`.

Response type:

```ts
export interface DeleteRepoResult {
	id: string;
}

export type DeleteRepoResponse = ApiEnvelope<DeleteRepoResult>;
```

```bash
curl --request DELETE "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": {
		"id": "repo_123"
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

### Fork a repo

Route: `POST /artifacts/namespaces/:namespace/repos/:name/fork`

Request body:

- `name` `RepoName` required
- `description` `string` optional
- `read_only` `boolean` optional
- `default_branch_only` `boolean` optional

Response type:

```ts
export interface ForkRepoRequest {
	name: RepoName;
	description?: string;
	read_only?: boolean;
	default_branch_only?: boolean;
}

export interface ForkRepoResult extends CreateRepoResult {
	objects: number;
}

export type ForkRepoResponse = ApiEnvelope<ForkRepoResult>;
```

```bash
curl --request POST "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/fork" \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--header "Content-Type: application/json" \
	--data '{
	  "name": "starter-repo-copy",
	  "description": "Fork for testing",
	  "read_only": false,
	  "default_branch_only": true
	}'
```

```json
{
	"result": {
		"id": "repo_456",
		"name": "starter-repo-copy",
		"description": "Repository for automation experiments",
		"default_branch": "main",
		"remote": "https://<ACCOUNT_ID>.artifacts.cloudflare.net/git/default/starter-repo-copy.git",
		"token": "art_v2_x_89abcdef0123456789abcdef0123456789abcdef?expires=1760003600",
		"objects": 128
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

### Shallow fork a repo

Route: `POST /artifacts/namespaces/:namespace/repos/:name/shallow-fork`

Copies the files of one commit from a source repo into the repo named in the route. The target repo must already exist and be empty. The target gets one new commit with no parent on its default branch. No other history, branches, tags, or objects from the source are copied.

Request body:

- `source.namespace` `string` required
- `source.name` `RepoName` required
- `commit` `string` required — Full 40-character commit hash. Branch and tag names are not accepted.
- `message` `string` optional — Commit message for the new commit, 1–65,536 characters. Defaults to the source commit message.

Response type:

```ts
export interface ShallowForkRequest {
	source: {
		namespace: string;
		name: RepoName;
	};
	commit: string;
	message?: string;
}

export interface ShallowForkResult {
	head: string;
	tree: string;
	source_commit: string;
	objects: number;
}

export type ShallowForkResponse = ApiEnvelope<ShallowForkResult>;
```

```bash
curl --request POST "$ARTIFACTS_BASE_URL/repos/customer-site-123/shallow-fork" \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--header "Content-Type: application/json" \
	--data '{
	  "source": { "namespace": "templates", "name": "storefront" },
	  "commit": "9f2c1e7a4b8d3f6e0a1c5b9d2e7f4a8c3b6d1e0f"
	}'
```

```json
{
	"result": {
		"head": "1b1cd1e7343b280990837641fa559c3cfe219693",
		"tree": "6402f7b7d13f21915d85d8ec2cd1e3faa1082ca8",
		"source_commit": "9f2c1e7a4b8d3f6e0a1c5b9d2e7f4a8c3b6d1e0f",
		"objects": 1843
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

The request returns `201 Created` for a new fork. Repeating the same request returns `200 OK` with the same `head`, so retries are safe.

| Status | Meaning |
| --- | --- |
| `400` | The body is invalid, or the commit has more than 250,000 files and folders. |
| `404` | The source repo, the commit, or the target repo does not exist. |
| `409` | The target repo is not empty, for example because it already holds a different fork. |
| `413` | The copy would exceed the target repo's storage limit. |
| `422` | `commit` is not a commit, or the commit contains a file that cannot be copied. |
| `503` | Another write to the target repo is in progress. Retry after the `Retry-After` delay. |

For a step-by-step workflow, refer to [Fork repositories from templates](https://developers.cloudflare.com/artifacts/guides/fork-from-templates/).

### Import a public HTTPS remote

Route: `POST /artifacts/namespaces/:namespace/repos/:name/import`

Request body:

- `url` `string` required
- `branch` `string` optional
- `depth` `number` optional
- `read_only` `boolean` optional

Response type:

```ts
export interface ImportRepoRequest {
	url: string;
	branch?: string;
	depth?: number;
	read_only?: boolean;
}

export type ImportRepoResponse = ApiEnvelope<CreateRepoResult>;
```

Pass a full HTTPS Git remote URL, for example `https://github.com/facebook/react` or `https://gitlab.com/group/project.git`.

```bash
curl --request POST "$ARTIFACTS_BASE_URL/repos/react-mirror/import" \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--header "Content-Type: application/json" \
	--data '{
	  "url": "https://github.com/facebook/react",
	  "branch": "main",
	  "depth": 100
	}'
```

```json
{
	"result": {
		"id": "repo_789",
		"name": "react-mirror",
		"description": null,
		"default_branch": "main",
		"remote": "https://<ACCOUNT_ID>.artifacts.cloudflare.net/git/default/react-mirror.git",
		"token": "art_v2_x_fedcba9876543210fedcba9876543210fedcba98?expires=1760007200"
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

If a repo exists but is still importing or forking, this route can return `409 Conflict` with a retriable error message.

## Repo content

These routes read Git refs, objects, trees, and files from an existing repo. Object routes use immutable Git SHA-1 hashes. Ref, path-based tree, and file routes resolve mutable branches, tags, or commit hashes.

You can call every route in this section either from a server using the Cloudflare API base URL (`$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/...`) and a Cloudflare API token, or directly from a browser using the CORS-enabled `/content` base URL and a repo-scoped Bearer token.

### Browser and CORS access

To read repository content directly from browsers, SPAs, or client apps without exposing a Cloudflare API token, send read-only requests to the `/content` base URL on your Git remote host:

```txt
https://<ACCOUNT_ID>.artifacts.cloudflare.net/content/<namespace>/<repo>
```

When developing locally with Miniflare, Wrangler, or Vite, the local simulator serves the same `/content/<namespace>/<repo>` routes on the loopback origin returned in `repo.remote` (for example, `http://127.0.0.1:<port>/content/<namespace>/<repo>`).

```js
const response = await fetch(
	`https://${accountId}.artifacts.cloudflare.net/content/${namespace}/${repo}/tree?ref=main&recursive=true`,
	{
		headers: {
			Authorization: `Bearer ${repoReadToken}`,
		},
	},
);

const { result, result_info } = await response.json();
```

```ts
const response = await fetch(
	`https://${accountId}.artifacts.cloudflare.net/content/${namespace}/${repo}/tree?ref=main&recursive=true`,
	{
		headers: {
			Authorization: `Bearer ${repoReadToken}`,
		},
	},
);

const { result, result_info } = await response.json();
```

- **Authentication**: Pass a repo-scoped `Authorization: Bearer <token>` header minted via the [Workers binding](https://developers.cloudflare.com/artifacts/api/workers-binding/#createtokenscope-ttl), [REST API](#create-a-token), or [CLI](https://developers.cloudflare.com/artifacts/api/cli-commands/). Both `read` and `write` tokens are accepted ( `write` tokens are attenuated to read-only). Cookies, HTTP Basic auth, and query-string tokens are not supported.
- **Methods**: `GET`, `HEAD`, and `OPTIONS` only. Other methods return `405 Method Not Allowed` with `Allow: GET, HEAD, OPTIONS`.
- **Routes**: All eight read routes below ( `refs`, `log`, `commit/:hash`, `tree`, `tree/:hash`, `blob/:hash`, `file`, and `raw/:ref/:path`) accept the same query parameters and return the same response shapes on both base URLs.

Because requests are authenticated per repository, responses never use public shared caching:

| Request type | `Cache-Control` |
| --- | --- |
| Immutable reads (object-hash routes, commit-SHA `/file`, `/raw`, `/tree`, cursor-pinned `/tree` pages, and full/root commit-SHA `/log` pages) | `private, max-age=31536000, immutable` |
| Mutable ref reads (branches, tags, `HEAD`, and `/refs`) | `no-cache` |

<details>

<summary>

CORS response headers

</summary>

Every <code>/content</code> response — including <code>OPTIONS</code> preflights (<code>204 No Content</code>), redirects, and JSON error envelopes — includes these headers. <code>Access-Control-Allow-Credentials</code> is never emitted.

| Header | Value |
| --- | --- |
| <code>Access-Control-Allow-Origin</code> | <code>*</code> |
| <code>Access-Control-Allow-Methods</code> | <code>GET, HEAD, OPTIONS</code> |
| <code>Access-Control-Allow-Headers</code> | <code>Authorization, If-None-Match, X-Artifacts-Preview</code> |
| <code>Access-Control-Expose-Headers</code> | <code>ETag, Content-Length, Content-Type, Retry-After, X-Artifacts-Truncated</code> |
| <code>Access-Control-Max-Age</code> | <code>86400</code> |
| <code>Vary</code> | <code>Authorization</code> |

</details>

### List refs

Route: `GET /artifacts/namespaces/:namespace/repos/:name/refs?prefix=&limit=&cursor=`

Lists the repository's symbolic `HEAD` and refs in ascending UTF-8 order. Annotated tags that peel to a commit include `peeled_hash`.

Query parameters:

- `prefix` `string` optional — Filter refs by full ref prefix starting with `refs/` (for example, `refs/heads/` or `refs/tags/`), up to 256 UTF-8 bytes.
- `limit` `number` optional (default: 100, max: 100)
- `cursor` `Cursor` optional — Pagination cursor returned in `result_info.cursor`. Must be paired with the same `prefix`.

Response type:

```ts
export type GitRefKind = "branch" | "tag" | "other";

export interface GitRefEntry {
	name: string;
	short_name: string;
	kind: GitRefKind;
	hash: string;
	peeled_hash?: string;
}

export interface ListRefsResult {
	head: {
		target: string;
		hash: string | null;
	};
	refs: GitRefEntry[];
}

export type ListRefsResponse = ApiEnvelope<ListRefsResult>;
```

```bash
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/refs?prefix=refs/heads/&limit=50" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": {
		"head": {
			"target": "refs/heads/main",
			"hash": "9f2c1e7a4b8d3f6e0a1c5b9d2e7f4a8c3b6d1e0f"
		},
		"refs": [
			{
				"name": "refs/heads/main",
				"short_name": "main",
				"kind": "branch",
				"hash": "9f2c1e7a4b8d3f6e0a1c5b9d2e7f4a8c3b6d1e0f"
			}
		]
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

### Read commit history

Route: `GET /artifacts/namespaces/:namespace/repos/:name/log?ref=&limit=&offset=`

```sh
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/log?ref=main&limit=10" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

### Read a commit

Route: `GET /artifacts/namespaces/:namespace/repos/:name/commit/:hash`

Returns `404` if the hash is missing or does not identify a commit.

```sh
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/commit/$COMMIT_HASH" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

### List a tree by ref and path

Route: `GET /artifacts/namespaces/:namespace/repos/:name/tree?ref=&path=&recursive=&limit=&max_depth=&cursor=`

Resolves a directory at a ref and optional path, returning entries with relative `path` and uncompressed byte `size` on file entries (`blob`, `exec`, `symlink`). When `truncated` is `true`, the response also includes the `X-Artifacts-Truncated: true` header.

Query parameters:

- `ref` `string` optional (default: "HEAD") — Branch, tag, or commit SHA-1.
- `path` `string` optional (default: "") — Repository-relative directory path.
- `recursive` `"true" | "false" | "1" | "0"` optional (default: "false") — Descend into subdirectories.
- `limit` `number` optional (default: 1000, max: 1000)
- `max_depth` `number` optional (default: 64, max: 64) — Maximum directory depth when `recursive` is enabled.
- `cursor` `Cursor` optional — Pagination cursor returned in `result_info.cursor`, pinned to the resolved `tree_hash`.

Response type:

```ts
export interface TreePathEntry {
	name: string;
	path: string;
	mode: string;
	hash: string;
	type: "tree" | "blob" | "symlink" | "gitlink" | "exec";
	size?: number;
}

export interface TreeListingResult {
	tree_hash: string;
	path: string;
	truncated: boolean;
	incomplete?: boolean;
	entries: TreePathEntry[];
}

export type TreeListingResponse = ApiEnvelope<TreeListingResult>;
```

```bash
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/tree?ref=main&path=src&recursive=true&limit=100" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": {
		"tree_hash": "6402f7b7d13f21915d85d8ec2cd1e3faa1082ca8",
		"path": "src",
		"truncated": false,
		"entries": [
			{
				"name": "index.ts",
				"path": "index.ts",
				"mode": "100644",
				"hash": "a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2",
				"type": "blob",
				"size": 512
			}
		]
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

### Read a tree by hash

Route: `GET /artifacts/namespaces/:namespace/repos/:name/tree/:hash`

Accepts a 40-character tree or commit SHA-1 hash. Commit hashes resolve to the commit's root tree. Blob or tag hashes return `422` (`INVALID_INPUT`).

```sh
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/tree/$TREE_HASH" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

### Read a blob

Route: `GET /artifacts/namespaces/:namespace/repos/:name/blob/:hash`

Returns raw blob bytes.

```sh
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/blob/$BLOB_HASH" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

### Read a file

Route: `GET /artifacts/namespaces/:namespace/repos/:name/file?ref=&path=`

Returns raw file bytes as `application/octet-stream`.

```sh
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/file?ref=main&path=README.md" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

### Read a raw file

Route: `GET /artifacts/namespaces/:namespace/repos/:name/raw/:ref/:path`

Returns file bytes with a sniffed `Content-Type`.

```sh
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/raw/main/README.md" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

## Tokens

These tokens authenticate Git routes and read-only [`/content` browser routes](#browser-and-cors-access). They do not authenticate `api.cloudflare.com` control-plane requests.

### List tokens for a repo

Route: `GET /artifacts/namespaces/:namespace/repos/:name/tokens?state=&per_page=&page=`

Query parameters:

- `state` `"active" | "expired" | "revoked" | "all"` optional (default: "active")
- `per_page` `number` optional (default: 30, max: 100)
- `page` `number` optional (default: 1)

Response type:

```ts
export interface ListTokensQuery {
	state?: TokenState | "all";
	per_page?: number;
	page?: number;
}

export type ListTokensResponse = ApiEnvelope<TokenInfo[]>;
```

```bash
curl "$ARTIFACTS_BASE_URL/repos/$ARTIFACTS_REPO/tokens?state=all&per_page=30&page=1" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": [
		{
			"id": "0123456789abcdef",
			"scope": "read",
			"state": "active",
			"created_at": "<ISO_TIMESTAMP>",
			"expires_at": "<ISO_TIMESTAMP>"
		}
	],
	"success": true,
	"errors": [],
	"messages": [],
	"result_info": {
		"page": 1,
		"per_page": 30,
		"total_pages": 1,
		"count": 1,
		"total_count": 1
	}
}
```

### Create a token

Route: `POST /artifacts/namespaces/:namespace/tokens`

Request body:

- `repo` `RepoName` required
- `scope` `"read" | "write"` optional (default: "write")
- `ttl` `number` optional — Token time-to-live in seconds. Minimum 60 (1 minute), maximum 31,536,000 (1 year). Defaults to 86,400 (24 hours).

Response type:

```ts
export interface CreateTokenRequest {
	repo: RepoName;
	scope?: Scope;
	ttl?: number;
}

export interface CreateTokenResult {
	id: string;
	plaintext: ArtifactToken;
	scope: Scope;
	expires_at: string;
}

export type CreateTokenResponse = ApiEnvelope<CreateTokenResult>;
```

```bash
curl --request POST "$ARTIFACTS_BASE_URL/tokens" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  --header "Content-Type: application/json" \
  --data '{
    "repo": "starter-repo",
    "scope": "read",
    "ttl": 3600
  }'
```

```json
{
	"result": {
		"id": "0123456789abcdef",
		"plaintext": "art_v2_x_0123456789abcdef0123456789abcdef01234567?expires=1760000000",
		"scope": "read",
		"expires_at": "<ISO_TIMESTAMP>"
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

### Revoke a token

Route: `DELETE /artifacts/namespaces/:namespace/tokens/:id`

Response type:

```ts
export interface DeleteTokenResult {
	id: string;
}

export type DeleteTokenResponse = ApiEnvelope<DeleteTokenResult>;
```

```bash
curl --request DELETE "$ARTIFACTS_BASE_URL/tokens/0123456789abcdef" \
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

```json
{
	"result": {
		"id": "0123456789abcdef"
	},
	"success": true,
	"errors": [],
	"messages": []
}
```

## Errors

Application errors also use the v4 envelope:

```ts
export interface ApiError {
	code: number;
	message: string;
	documentation_url?: string;
	source?: {
		pointer?: string;
	};
}
```

## Next steps

### [Workers binding](https://developers.cloudflare.com/artifacts/api/workers-binding/)

Call the same Artifacts operations from a Worker through the Artifacts binding.

### [Git protocol](https://developers.cloudflare.com/artifacts/api/git-protocol/)

Use repo remotes and tokens with standard git-over-HTTPS tooling.

Was this helpful?

YesNo

## On this page

[![](https://developers.cloudflare.com/_astro/logo.te5VL_aD.svg)Docs](https://developers.cloudflare.com/)

```json
{"@context":"https://schema.org","@type":"TechArticle","@id":"https://developers.cloudflare.com/artifacts/api/rest-api/#page","headline":"REST API","description":"Manage Artifacts repos and tokens over HTTP.","url":"https://developers.cloudflare.com/artifacts/api/rest-api/","inLanguage":"en","image":"https://developers.cloudflare.com/artifacts/api/rest-api/og.png?v=203efb725994f626","dateModified":"2026-12-17","publisher":{"@type":"Organization","name":"Cloudflare","description":"One platform for your apps, agents, and workforce. Build, secure, and scale without managing infrastructure","url":"https://www.cloudflare.com/","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"],"logo":{"@type":"ImageObject","url":"https://developers.cloudflare.com/logo.svg"},"address":{"@type":"PostalAddress","streetAddress":"101 Townsend St","addressLocality":"San Francisco","addressRegion":"CA","postalCode":"94107","addressCountry":"US"},"contactPoint":[{"@type":"ContactPoint","contactType":"Customer Support","url":"https://support.cloudflare.com/","availableLanguage":["English"]},{"@type":"ContactPoint","contactType":"Sales","url":"https://www.cloudflare.com/contact/","availableLanguage":["English"]}]},"isPartOf":{"@type":"WebSite","@id":"https://developers.cloudflare.com/#website","name":"Cloudflare Docs","url":"https://developers.cloudflare.com/"}}
```
