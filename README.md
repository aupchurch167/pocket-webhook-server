# pocket-webhook-server

A simple Node.js webhook server built with Express.

## Setup

```bash
npm install
```

## Usage

```bash
# Start the server
npm start

# Start with file-watching (dev mode, Node 18+)
npm run dev
```

The server listens on port **3000** by default. Set the `PORT` environment variable to change it.

## Endpoints

| Method | Path       | Description                  |
|--------|------------|------------------------------|
| GET    | `/health`  | Health check                 |
| POST   | `/webhook` | Receives incoming webhooks   |

## Signature Verification

Set the `WEBHOOK_SECRET` environment variable to enable HMAC-SHA256 signature verification. When enabled, requests must include an `x-webhook-signature` header containing the hex-encoded HMAC digest of the JSON body.

## Testing

Send a test webhook with curl:

```bash
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -H "x-webhook-event: test.event" \
  -d '{"hello": "world"}'
```
