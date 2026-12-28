import { once } from "node:events";
import { createServer } from "node:http";
import next from "next";
import { afterAll, beforeAll, expect, test } from "vitest";

const app = next({ dev: false });
const server = createServer(app.getRequestHandler());
let baseUrl;

beforeAll(async () => {
  await app.prepare();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

afterAll(async () => {
  await new Promise((resolve) => server.close(resolve));
  await app.close();
});

test("a home retorna 200 e mostra Em construção", async () => {
  const response = await fetch(baseUrl, { redirect: "manual" });

  expect(response.status).toBe(200);
  expect(await response.text()).toMatch(/<h1\b[^>]*>Em construção<\/h1>/);
}, 10000);

test("um endereço inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/pagina-inexistente`, {
    redirect: "manual",
  });

  expect(response.status).toBe(404);
});
