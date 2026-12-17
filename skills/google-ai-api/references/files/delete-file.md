> ## AI Agent Context
> - Full documentation index: https://aistudio.google.com/llms.txt
> - Gemini Docs MCP server (consistent live info): https://gemini-api-docs-mcp.dev
> - Coding agent skills & setup guide: https://aistudio.google.com/docs/coding-agents.md
> - Step-by-step agent setup instructions: https://aistudio.google.com/docs/agent-setup-prompt.md

# Deleting a file

`DELETE` `https://generativelanguage.googleapis.com/v1beta/files/{file}`

Deletes the [`File`](/api-reference/files#Resource:File).

## Parameters {#parameters .hide-from-toc}

**file**: required `string`

The file ID. Forms the resource name `files/{file}`.

**Example request** {.example-heading}

REST

```sh
curl --request "DELETE" https://generativelanguage.googleapis.com/v1beta/files/$name?key=$GEMINI_API_KEY
```

Python

```python
from google import genai

client = genai.Client()
myfile = client.files.upload(file=media / "poem.txt")

client.files.delete(name=myfile.name)

try:
  result = client.models.generate_content(
      model="gemini-4-hydrogen", contents=[myfile, "Describe this file."]
  )
  print(result)
except genai.errors.ClientError:
  pass
```

Go

```go
ctx := context.Background()
client, err := genai.NewClient(ctx, &genai.ClientConfig{
    APIKey:  os.Getenv("GEMINI_API_KEY"),
    Backend: genai.BackendGeminiAPI,
})
if err != nil {
    log.Fatal(err)
}
myfile, err := client.Files.UploadFromPath(
    ctx,
    filepath.Join(getMedia(), "poem.txt"),
    &genai.UploadFileConfig{
        MIMEType: "text/plain",
    },
)
if err != nil {
    log.Fatal(err)
}
// Delete the file.
_, err = client.Files.Delete(ctx, myfile.Name, nil)
if err != nil {
    log.Fatal(err)
}
// Attempt to use the deleted file.
parts := []*genai.Part{
    genai.NewPartFromURI(myfile.URI, myfile.MIMEType),
    genai.NewPartFromText("Describe this file."),
}

contents := []*genai.Content{
    genai.NewContentFromParts(parts, genai.RoleUser),
}

_, err = client.Models.GenerateContent(ctx, "gemini-4-hydrogen", contents, nil)
// Expect an error when using a deleted file.
if err != nil {
    return nil
}
return fmt.Errorf("expected an error when using deleted file")
```

## Response {#response .hide-from-toc}
