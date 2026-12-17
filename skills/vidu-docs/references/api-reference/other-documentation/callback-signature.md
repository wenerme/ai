# Callback Signature Algorithm

## Signature Generation Formula

```plain
signature = base64(HMAC-SHA256(secret_key, signingString))
```

Where:

- `secret_key` is the token used when creating the task

- `signingString` is the signing string, constructed according to the following format

## Signing String Construction Method

```plain
signingString = http_method + "\n" + http_uri + "\n" + canonical_query_string + "\n" + access_key + "\n" + Date + "\n" + signed_headers_string
```

Parameter descriptions:

- `http_method`: HTTP request methods defined in the HTTP protocol such as GET, PUT, POST, etc., must be in uppercase form

- `http_uri`: The path portion of the URL, extracted from callback_url using standard URL parsing. It must start with "/"; an empty path is "/"

- `canonical_query_string`: The query parameter portion of the URL, extracted from callback_url using standard URL parsing. If there are no query parameters, this is an empty string

- `access_key`: API identifier, fixed as "vidu"

- `Date`: The Date in the request header (GMT format)

- `signed_headers_string`: Headers specified by X-HMAC-SIGNED-HEADERS, taken from the request headers in order and concatenated in the following format:

```plain
HeaderKey1 + ":" + HeaderValue1 + "\n" +
HeaderKey2 + ":" + HeaderValue2 + "\n" +
...
HeaderKeyN + ":" + HeaderValueN + "\n"
```

## Request Headers

The request headers related to signing include:

- `Date`: GMT-format time, for example: "Tue, 06 May 2025 12:09:42 GMT"

- `x-request-nonce`: Random string used to prevent replay attacks

- `X-HMAC-SIGNED-HEADERS`: List of header fields used in the signature, separated by semicolons, for example: "Date;x-request-nonce"

- `X-HMAC-SIGNATURE`: The final computed signature

- `X-HMAC-ALGORITHM`: Signature algorithm, fixed as "hmac-sha256"

- `X-HMAC-ACCESS-KEY`: Access key identifier, fixed as "vidu"

## Example

### Sample Request

```shell
curl -i http://127.0.0.1:8080/vidu/callback?name=james&age=36 \
-H "X-HMAC-SIGNED-HEADERS: Date;x-request-nonce" \
-H "Date: Tue, 06 May 2025 12:09:42 GMT" \
-H "x-request-nonce: 123e4567-e89b-12d3-a456-426614174000" \
-H "X-HMAC-ALGORITHM: hmac-sha256" \
-H "X-HMAC-ACCESS-KEY: vidu" \
-H "Content-Type: application/json" \
-H "X-HMAC-SIGNATURE: signature_value_here" \
-d '{
  "state": "success",
  "err_code": "",
  "creations": [
    {
      "id": "your_creations_id",
      "url": "your_generated_results_url",
      "cover_url": "your_generated_results_cover_url"
    }
  ]
}'
```

### Generated Signing String

Using a standard URL parsing library to parse the full URL `http://127.0.0.1:8080/vidu/callback?name=james&age=36`, the final generated signing string is:

```plain
POST
/vidu/callback
name=james&age=36
vidu
Tue, 06 May 2025 12:09:42 GMT
Date:Tue, 06 May 2025 12:09:42 GMT
x-request-nonce:123e4567-e89b-12d3-a456-426614174000
```

Note:

1. There is a trailing newline character at the end of the string

1. `/vidu/callback` is the Path portion extracted from the URL using a standard URL parsing library

1. `name=james&age=36` is the RawQuery portion extracted from the URL using a standard URL parsing library

1. The key used for signing is the application's TokenSecret

### Python Implementation Example

```python
import base64
import hmac
import hashlib
import urllib.parse
import uuid

def generate_signature(secret_key, http_method, callback_url, date, headers, header_order):
    # Parse the URL using a standard URL parsing library
    parsed_url = urllib.parse.urlparse(callback_url)
    uri = parsed_url.path or "/"
    query_string = parsed_url.query or ""
    
    # Build the signing string
    signing_string = (
        f"{http_method}\n"
        f"{uri}\n"
        f"{query_string}\n"
        f"vidu\n"  # Fixed access_key
        f"{date}\n"
    )
    
    # Add header information
    for header in header_order:
        signing_string += f"{header}:{headers[header]}\n"
    
    # Compute the signature
    h = hmac.new(
        secret_key.encode('utf-8'),
        signing_string.encode('utf-8'),
        hashlib.sha256
    )
    
    # Base64 encode
    return base64.b64encode(h.digest()).decode('utf-8')

# Example usage
secret_key = 'your_secret_token'
http_method = 'POST'
callback_url = 'http://127.0.0.1:8080/vidu/callback?name=james&age=36'
date = 'Tue, 06 May 2025 12:09:42 GMT'
nonce = str(uuid.uuid4())
headers = {
    'Date': date,
    'x-request-nonce': nonce
}
header_order = ['Date', 'x-request-nonce']

signature = generate_signature(secret_key, http_method, callback_url, date, headers, header_order)
print(signature)

# Build the complete HTTP request headers
request_headers = {
    'Date': date,
    'x-request-nonce': nonce,
    'X-HMAC-SIGNED-HEADERS': ';'.join(header_order),
    'X-HMAC-SIGNATURE': signature,
    'X-HMAC-ALGORITHM': 'hmac-sha256',
    'X-HMAC-ACCESS-KEY': 'vidu',
    'Content-Type': 'application/json'
}
```

### Go Implementation Example

```go
package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"fmt"
	"net/url"
	"strings"
	"time"
	
	"github.com/google/uuid"
)

func generateSignature(secretKey, httpMethod, callbackURL, date string, headers map[string]string, headerOrder []string) (string, error) {
	// Parse the URL using a standard URL parsing library
	uri := "/"
	queryString := ""
	
	parsedURL, err := url.Parse(callbackURL)
	if err != nil {
		return "", err
	}
	
	// Get the Path portion
	if parsedURL.Path != "" {
		uri = parsedURL.Path
	}
	
	// Get the query parameter portion
	queryString = parsedURL.RawQuery

	var signingStringBuilder strings.Builder
	
	// Add the HTTP method
	signingStringBuilder.WriteString(httpMethod)
	signingStringBuilder.WriteString("\n")

	// Add the URI
	signingStringBuilder.WriteString(uri)
	signingStringBuilder.WriteString("\n")

	// Add the query string
	signingStringBuilder.WriteString(queryString)
	signingStringBuilder.WriteString("\n")

	// Add the access key
	signingStringBuilder.WriteString("vidu")
	signingStringBuilder.WriteString("\n")

	// Add the date
	signingStringBuilder.WriteString(date)
	signingStringBuilder.WriteString("\n")

	// Add the request headers
	for _, header := range headerOrder {
		signingStringBuilder.WriteString(header)
		signingStringBuilder.WriteString(":")
		signingStringBuilder.WriteString(headers[header])
		signingStringBuilder.WriteString("\n")
	}

	signingString := signingStringBuilder.String()

	// Generate HMAC-SHA256
	h := hmac.New(sha256.New, []byte(secretKey))
	h.Write([]byte(signingString))

	// Base64 encode
	return base64.StdEncoding.EncodeToString(h.Sum(nil)), nil
}

func main() {
	secretKey := "your_secret_token"
	httpMethod := "POST"
	callbackURL := "http://127.0.0.1:8080/vidu/callback?name=james&age=36"
	currentTime := time.Now().UTC()
	date := currentTime.Format("Mon, 02 Jan 2006 15:04:05 GMT")
	nonce := uuid.New().String()
	
	headers := map[string]string{
		"Date":            date,
		"x-request-nonce": nonce,
	}
	
	headerOrder := []string{"Date", "x-request-nonce"}
	
	signature, err := generateSignature(secretKey, httpMethod, callbackURL, date, headers, headerOrder)
	if err != nil {
		fmt.Printf("Error generating signature: %v\n", err)
		return
	}
	
	fmt.Println("Signature:", signature)
	
	// Build the complete HTTP request headers
	requestHeaders := map[string]string{
		"Date":                 date,
		"x-request-nonce":      nonce,
		"X-HMAC-SIGNED-HEADERS": strings.Join(headerOrder, ";"),
		"X-HMAC-SIGNATURE":     signature,
		"X-HMAC-ALGORITHM":     "hmac-sha256",
		"X-HMAC-ACCESS-KEY":    "vidu",
		"Content-Type":         "application/json",
	}
	
	for k, v := range requestHeaders {
		fmt.Printf("%s: %s\n", k, v)
	}
}
```

## Notes

1. The signing string is very sensitive to formatting, including newlines and spaces

1. When using multi-line strings, you must ensure:

  - There are no extra leading spaces

  - The format of each line is precise

  - There is a trailing newline character at the end of the string

1. The headers specified by X-HMAC-SIGNED-HEADERS must be concatenated in the specified order

1. The HTTP method must be uppercase (e.g. POST, GET, etc.)

1. The URI must start with "/"

1. Query parameters must use the raw format and must not include "?"

1. During the signing process, the system uses a standard URL parsing library to extract the URI and query parameter portions from callback_url

1. To prevent replay attacks, the x-request-nonce request header should contain a random value (UUID format)
