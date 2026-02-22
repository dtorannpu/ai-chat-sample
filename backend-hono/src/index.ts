import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { createUIMessageStream, createUIMessageStreamResponse } from "ai";

console.log("Starting Hono server...");

const app = new Hono();
app.use("*", cors());

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.post("/api/chat", async () => {
  //const { messages }: { messages: UIMessage[] } = await c.req.json();
  const stream = createUIMessageStream({
    execute: ({ writer }) => {
      writer.write({ type: "start" });

      writer.write({ type: "data-custom", data: { custom: "テスト" } });
    },
  });

  return createUIMessageStreamResponse({ stream });
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
