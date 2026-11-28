import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";
import { createHmac, randomBytes } from "node:crypto";
import path from "node:path";
import assert from "node:assert/strict";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dotnet =
  process.env.STACKED_DOTNET || path.join(root, ".tools/dotnet/dotnet.exe");
const secret = randomBytes(48).toString("hex");
const children = [];
let directoryMode = "normal";
let directoryHealth = "healthy";
const universeId = "a1000000-0000-4000-8000-000000000001";
const mock = createServer((request, response) => {
  response.setHeader("content-type", "application/json");
  if (request.url === "/player-directory/health") {
    if (directoryHealth === "timeout") {
      setTimeout(
        () =>
          response.end(
            JSON.stringify({ status: "healthy", service: "player-directory" }),
          ),
        2500,
      );
      return;
    }
    response.statusCode = directoryHealth === "unavailable" ? 503 : 200;
    response.end(
      directoryHealth === "malformed"
        ? "{invalid"
        : JSON.stringify({
            status:
              directoryHealth === "wrong-service" ? "healthy" : directoryHealth,
            service:
              directoryHealth === "wrong-service"
                ? "league"
                : "player-directory",
          }),
    );
  } else if (request.url === "/api/v1/universes") {
    response.end(
      directoryMode === "invalid-json"
        ? "{invalid"
        : JSON.stringify([
            {
              id: universeId,
              name: "Contract test reference",
              sourceKind: "synthetic-fixture",
            },
          ]),
    );
  } else if (
    request.url.startsWith(`/api/v1/universes/${universeId}/players?`)
  ) {
    response.end(
      JSON.stringify({
        contractVersion: directoryMode === "future-version" ? 2 : 1,
        universe: {
          id: universeId,
          name: "Contract test reference",
          sourceKind: "synthetic-fixture",
        },
        asOf: "2024-10-01",
        players: [],
      }),
    );
  } else if (request.url === "/health")
    response.end(JSON.stringify({ status: "healthy", service: "league" }));
  else if (request.url === "/api/v1/status")
    response.end(
      JSON.stringify({
        service: "Stacked.League",
        contractVersion: 1,
        environment: "Development",
        checkedAt: new Date().toISOString(),
      }),
    );
  else {
    response.statusCode = 404;
    response.end("{}");
  }
});
function token(role, expires = 60, key = secret) {
  const encode = (value) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const body =
    encode({ alg: "HS256", typ: "JWT" }) +
    "." +
    encode({
      sub: "test-user",
      role,
      iss: "stacked-tests",
      aud: "stacked-gateway",
      exp: Math.floor(Date.now() / 1000) + expires,
    });
  return (
    body + "." + createHmac("sha256", key).update(body).digest("base64url")
  );
}
async function start(port, environment) {
  const child = spawn(
    dotnet,
    [
      path.join(
        root,
        "backend/gateways/Stacked.UI.Gateway/bin/Debug/net10.0/Stacked.UI.Gateway.dll",
      ),
      "--urls",
      `http://127.0.0.1:${port}`,
    ],
    {
      env: {
        ...process.env,
        Services__League: "http://127.0.0.1:5198",
        Services__PlayerDirectory: "http://127.0.0.1:5198/player-directory/",
        ASPNETCORE_ENVIRONMENT: environment,
        Authentication__Authority: "",
        Authentication__TestSigningKey: secret,
      },
      windowsHide: true,
      stdio: "ignore",
    },
  );
  children.push(child);
  for (let i = 0; i < 120; i++) {
    try {
      if ((await fetch(`http://127.0.0.1:${port}/health`)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw Error("Test gateway did not start");
}
async function status(route, expected, bearer, port = 5199) {
  const response = await fetch(
    `http://127.0.0.1:${port}${route}`,
    bearer ? { headers: { Authorization: `Bearer ${bearer}` } } : {},
  );
  assert.equal(response.status, expected, `${route} status`);
  return response;
}
try {
  await start(5199, "Development");
  assert.equal(
    (await (await status("/api/ui/status", 503)).json()).title,
    "League service unavailable",
  );
  await status("/api/admin/anything", 404);
  const offlineServices = await (await status("/api/ui/services", 200)).json();
  assert.equal(
    offlineServices.services.find((s) => s.id === "gateway").status,
    "healthy",
  );
  assert.equal(
    offlineServices.services.find((s) => s.id === "league").status,
    "unavailable",
  );
  assert.equal(
    offlineServices.services.find((s) => s.id === "player-directory").status,
    "unavailable",
  );
  assert.equal(
    offlineServices.services.find((s) => s.id === "competition").status,
    "not-implemented",
  );
  assert.equal(
    (await (await status("/api/ui/players", 503)).json()).code,
    "player_directory_unavailable",
  );
  await status("/api/admin/status", 401);
  await status("/api/admin/status", 403, token("manager"));
  await status("/api/admin/status", 401, token("system-admin", -5));
  await status(
    "/api/admin/status",
    401,
    token("system-admin", 60, randomBytes(48).toString("hex")),
  );
  await status("/api/admin/status", 200, token("system-admin"));
  await status("/api/admin/league-health", 401);
  await new Promise((resolve, reject) => {
    mock.once("error", reject);
    mock.listen(5198, "127.0.0.1", resolve);
  });
  const result = await (await status("/api/ui/status", 200)).json();
  assert.equal(result.league.service, "Stacked.League");
  assert.equal(result.gateway, "healthy");
  const healthResponse = await status("/api/ui/services", 200);
  assert.equal(healthResponse.headers.get("cache-control"), "no-store");
  const healthyServices = await healthResponse.json();
  assert.equal(healthyServices.services.length, 12);
  assert.equal(
    healthyServices.services.find((s) => s.id === "league").status,
    "healthy",
  );
  assert.equal(
    healthyServices.services.find((s) => s.id === "player-directory").status,
    "healthy",
  );
  assert.ok(!JSON.stringify(healthyServices).includes("5198"));
  for (const state of [
    "unavailable",
    "malformed",
    "degraded",
    "wrong-service",
    "timeout",
  ]) {
    directoryHealth = state;
    const partial = await (await status("/api/ui/services", 200)).json();
    assert.equal(
      partial.services.find((s) => s.id === "league").status,
      "healthy",
    );
    assert.equal(
      partial.services.find((s) => s.id === "player-directory").status,
      "unavailable",
    );
  }
  directoryHealth = "healthy";
  const directory = await status("/api/ui/players?asOf=2024-10-01", 200);
  assert.equal(directory.headers.get("cache-control"), "no-store");
  assert.equal((await directory.json()).selection.universe.id, universeId);
  const invalidDate = await status("/api/ui/players?asOf=not-a-date", 400);
  assert.match(
    invalidDate.headers.get("content-type"),
    /application\/problem\+json/,
  );
  await status("/api/ui/players?universeId=not-an-id", 400);
  await status(
    "/api/ui/players?universeId=00000000-0000-0000-0000-000000000000",
    404,
  );
  await status("/api/v1/universes", 404);
  directoryMode = "invalid-json";
  await status("/api/ui/players", 503);
  directoryMode = "future-version";
  await status("/api/ui/players", 503);
  directoryMode = "normal";
  assert.equal(
    (
      await (
        await status("/api/admin/league-health", 200, token("system-admin"))
      ).json()
    ).service,
    "league",
  );
  await status("/api/admin/league-health/extra", 404, token("system-admin"));
  await start(5196, "Production");
  await status("/api/admin/status", 401, token("system-admin"), 5196);
  await status("/openapi/v1.json", 404, undefined, 5196);
  await status("/api/ui/services", 404, undefined, 5196);
  console.log(
    "PASS: composition, downstream failure, explicit proxy, 401/403/admin, invalid/expired signatures and production fail-closed policy.",
  );
} finally {
  mock.closeAllConnections();
  mock.close();
  for (const child of children)
    if (child.pid) {
      try {
        execFileSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], {
          windowsHide: true,
          stdio: "ignore",
        });
      } catch {}
    }
}
