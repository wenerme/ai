import { expect, test } from "bun:test";
import { isCanonicalOpenApiName, isOpenApiDocument } from "./lint-openapi-names";

test.each([
  "openapi.json",
  "openapi.yaml",
  "v2.openapi.yaml",
  "managed-agents.openapi.json",
  "http-api-v3.openapi.yaml",
])("accepts canonical filename %s", (name) => {
  expect(isCanonicalOpenApiName(name)).toBe(true);
});

test.each([
  "openapi.yml",
  "openapi_v2.yaml",
  "openapi-chat.json",
  "Chat.openapi.json",
  "chat.openapi.JSON",
  "chat--models.openapi.json",
  "chat_models.openapi.yaml",
  "chat.models.openapi.json",
  ".openapi.json",
  "openapi.json\n",
])("rejects noncanonical filename %j", (name) => {
  expect(isCanonicalOpenApiName(name)).toBe(false);
});

test.each([
  ["vendor.JSON", '{"info":{"title":"Example"},"openapi":"3.0.3","paths":{}}'],
  ["vendor.json", String.raw`{"\u006fpenapi":"3.0.3","paths":{}}`],
  ["vendor.yaml", String.raw`"\u006fpenapi": "3.1.0"` + "\npaths: {}"],
  ["vendor.yaml", '# Comment\n---\ninfo: {title: Example}\n"openapi": "3.1.0"\npaths: {}'],
  ["vendor.yml", "{openapi: 3.2.0, info: {title: Example}, paths: {}}"],
  ["api-v2.yaml", "swagger: '2.0'\ninfo: {title: Example}\npaths: {}"],
  ["api-v2.json", '{"swagger":"2.0","info":{"title":"Example"},"paths":{}}'],
])("finds a top-level spec in %s", (path, text) => {
  expect(isOpenApiDocument(path, text)).toBe(true);
});

test.each([
  ["smithy.json", '{"smithy":"2.0","shapes":{}}'],
  ["discovery.json", '{"kind":"discovery#restDescription","discoveryVersion":"v1"}'],
  ["event.yaml", 'asyncapi: 3.0.0\ninfo: {title: "OpenAPI 3.1.0"}'],
  ["metadata.json", '{"title":"OpenAPI 3.1.0","example":{"openapi":"3.1.0"}}'],
  ["list.json", '[{"openapi":"3.1.0"}]'],
  ["example.yml", "# openapi: 3.1.0\nexample: |\n  openapi: 3.1.0"],
  ["other.yaml", "openapi: 2.0.0\nswagger: '2.1'"],
  ["template.yaml", "parameter: {{ .Values.someThing"],
])("ignores documents without a supported top-level version in %s", (path, text) => {
  expect(isOpenApiDocument(path, text)).toBe(false);
});

test.each([
  ["skills/provider/broken.json", '{"openapi":"3.1.0","body":"fixture-marker",'],
  ["skills/provider/broken.yaml", "openapi: 3.1.0\ninfo: [fixture-marker,"],
])("reports the path of malformed %s without the body", (path, text) => {
  expect(() => isOpenApiDocument(path, text)).toThrow(
    new RegExp(`^Cannot parse YAML/JSON document ${JSON.stringify(path).replaceAll(".", "\\.")}\\.$`),
  );
});
