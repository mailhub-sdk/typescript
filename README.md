# MailHub TypeScript SDK

Official TypeScript SDK for the MailHub API.

## Requirements

- A JavaScript/TypeScript runtime with a native Fetch API (e.g. Node.js 18+, browsers, Deno, Bun)

## Installation

```bash
npm install mailhub
```

## Usage

```typescript
import { MailhubApiClient } from "mailhub";

const client = new MailhubApiClient({
    environment: "https://api.mailhub.co.kr",
    apiKey: "YOUR_API_KEY",
});

await client.message.sendMessage({
    toEmail: "user@example.com",
    fromEmail: "noreply@example.com",
    subject: "Hello from MailHub",
    html: "<p>Hello!</p>",
});
```

## Available Resources

The client exposes one sub-client per resource:

```
client.contact
client.contactField
client.message
client.suppression
```

## Error Handling

Non-2XX responses throw a `MailhubApiError`, which exposes the HTTP status code and the response body:

```typescript
import { MailhubApiError } from "mailhub";

try {
    await client.message.sendMessage({ toEmail: "user@example.com" });
} catch (err) {
    if (err instanceof MailhubApiError) {
        console.log(err.statusCode);
        console.log(err.body);
    }
}
```

## License

MIT
