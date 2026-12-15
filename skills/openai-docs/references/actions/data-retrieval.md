# Data retrieval with GPT Actions

> For the complete documentation index, see [llms.txt](/llms.txt). Markdown versions of documentation pages are available by appending `.md` to the page URL.

One of the most common tasks an action in a GPT can perform is data retrieval. An action might:

1. Access an API to retrieve data based on a keyword search
2. Access a relational database to retrieve records based on a structured query
3. Access a vector database to retrieve text chunks based on semantic search

We’ll explore considerations specific to the various types of retrieval integrations in this guide.

## Data retrieval using APIs

Many services provide REST APIs to search for and retrieve records, such as customer data in Salesforce or documents in Google Drive.

When building an action to integrate with a provider's REST API, start by reviewing the existing documentation. You’ll need to confirm a few things:

1. Retrieval methods
   - **Search** - Each provider will support different search semantics, but generally you want a method which takes a keyword or query string and returns a list of matching documents. See [Google Drive’s `file.list` method](https://developers.google.com/drive/api/guides/search-files) for an example.
   - **Get** - Once you’ve found matching documents, you need a way to retrieve them. See [Google Drive’s `file.get` method](https://developers.google.com/drive/api/reference/rest/v3/files/get) for an example.
2. Authentication scheme
   - For example, [Google Drive uses OAuth](https://developers.google.com/workspace/guides/configure-oauth-consent) to authenticate users and ensure that only their available files are available for retrieval.
3. OpenAPI spec
   - If your provider publishes an OpenAPI file, import it into your action. See the [ticketing API example](https://developer.zendesk.com/api-reference/ticketing/introduction/#download-openapi-file).
     - You may want to remove references to methods your GPT _won’t_ access, which constrains the actions your GPT can perform.
   - If the provider doesn't supply a schema, use its API documentation to [write an OpenAPI schema](https://developers.openai.com/api/docs/actions/getting-started.md#step-1-write-and-test-the-openapi-schema) for the operations you need.

Your goal is to get the GPT to use the action to search for and retrieve documents containing context which are relevant to the user’s prompt. Your GPT follows your instructions to use the provided search and get methods to achieve this goal.

## Data retrieval using Relational Databases

Organizations use relational databases to store a variety of records pertaining to their business. These records can contain useful context that will help improve your GPT’s responses. For example, let’s say you are building a GPT to help users understand the status of an insurance claim. If the GPT can look up claims in a relational database based on a claims number, the GPT will be much more useful to the user.

When building an action to integrate with a relational database, there are a few things to keep in mind:

1. Availability of REST APIs
   - If your database doesn't expose a REST API, use a service between the GPT and the database.
   - The service handles three tasks.
     - Accept a formal query string
     - Pass the query string to the database
     - Respond back to the requester with the returned records
2. Accessibility from the public internet
   - Unlike APIs which are designed to be accessed from the public internet, relational databases are traditionally designed to be used within an organization’s application infrastructure. Because GPTs are hosted on OpenAI’s infrastructure, you’ll need to make sure that any APIs you expose are accessible outside of your firewall.
3. Complex query strings
   - Tell the GPT which query language your database supports, such as SQL.
4. Database permissions
   - Although databases support user-level permissions, it is likely that your end users won’t have permission to access the database directly. If you opt to use a service account to provide access, consider giving the service account read-only permissions. This can avoid inadvertently overwriting or deleting existing data.

Your goal is to get the GPT to write a formal query related to the user’s prompt, submit the query via the action, and then use the returned records to augment the response.

## Data retrieval using Vector Databases

For semantic search, use a vector database. See the [list of vector databases](https://github.com/openai/chatgpt-retrieval-plugin#choosing-a-vector-database) for managed and self-hosted options.

When building an action to integrate with a vector database, there are a few things to keep in mind:

1. Availability of REST APIs
   - If your vector database doesn't expose a REST API, use an API gateway as described below.
2. Accessibility from the public internet
   - Unlike APIs which are designed to be accessed from the public internet, relational databases are traditionally designed to be used within an organization’s application infrastructure. Because GPTs are hosted on OpenAI’s infrastructure, you’ll need to make sure that any APIs you expose are accessible outside of your firewall.
3. Query embedding
   - As discussed above, vector databases typically accept a vector embedding (as opposed to plain text) as query input. This means that you need to use an embedding API to convert the query input into a vector embedding before you can submit it to the vector database. This conversion is best handled in the REST API gateway, so that the GPT can submit a plaintext query string.
4. Database permissions
   - Because vector databases store text chunks as opposed to full documents, it can be difficult to maintain user permissions which might have existed on the original source documents. Remember that any user who can access your GPT will have access to all of the text chunks in the database and plan accordingly.

### API gateway for vector databases

The API gateway handles two tasks.

1. Expose access to the vector database via a REST API
2. Convert plaintext query strings into vector embeddings

![API gateway for a vector database](https://cdn.openai.com/API/docs/images/actions-db-diagram.webp)

The goal is to get your GPT to submit a relevant query to a vector database to trigger a semantic search, and then use the returned text chunks to augment the response.