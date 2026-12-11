import "reflect-metadata";

import assert from "node:assert/strict";
import { test } from "node:test";

import { NestFactory } from "@nestjs/core";
import { FastifyAdapter } from "@nestjs/platform-fastify";

import { AppModule } from "../dist/app.module.js";

async function startApi(t) {
  const adapter = new FastifyAdapter({ logger: false });
  const app = await NestFactory.create(AppModule, adapter, { logger: false });
  t.after(() => app.close());
  await app.init();
  const http = adapter.getInstance();
  await http.ready();
  return http;
}

test("GET /health returns the service name and readiness", async (t) => {
  const http = await startApi(t);
  const response = await http.inject({ method: "GET", url: "/health" });

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), { status: "ok", service: "autoqa-api" });
});

test("a created project is returned by the list endpoint", async (t) => {
  const http = await startApi(t);
  const headers = { "x-organization-id": "demo-org" };
  const name = "Checkout Quality";
  const created = await http.inject({
    method: "POST",
    url: "/v1/projects",
    headers,
    payload: { name },
  });

  assert.equal(created.statusCode, 201);
  const project = created.json();
  assert.equal(project.name, name);
  assert.equal(project.organizationId, "demo-org");

  const listed = await http.inject({
    method: "GET",
    url: "/v1/projects",
    headers,
  });
  assert.equal(listed.statusCode, 200);
  assert.deepEqual(listed.json(), [project]);
});

test("an incomplete event is rejected with a contract error", async (t) => {
  const http = await startApi(t);
  const response = await http.inject({
    method: "POST",
    url: "/v1/contracts/domain-events/validate",
    payload: { eventId: "demo-event" },
  });

  assert.equal(response.statusCode, 422);
  const result = response.json();
  assert.equal(result.code, "invalid_domain_event");
  assert.ok(result.errors.length > 0);
});
