import { spawn, execFileSync } from "node:child_process";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import openapiTS, { astToString } from "openapi-typescript";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const dotnet =
  process.env.STACKED_DOTNET || path.join(root, ".tools/dotnet/dotnet.exe");
const child = spawn(
  dotnet,
  [
    path.join(
      root,
      "backend/gateways/Stacked.UI.Gateway/bin/Debug/net10.0/Stacked.UI.Gateway.dll",
    ),
    "--urls",
    "http://127.0.0.1:5197",
  ],
  {
    cwd: root,
    env: { ...process.env, ASPNETCORE_ENVIRONMENT: "Development" },
    windowsHide: true,
    stdio: "ignore",
  },
);
child.on("error", (error) => {
  console.error(error);
  process.exitCode = 1;
});
try {
  let schema;
  for (let i = 0; i < 120; i++) {
    try {
      const response = await fetch("http://127.0.0.1:5197/openapi/v1.json", {
        signal: AbortSignal.timeout(1000),
      });
      if (response.ok) {
        schema = await response.json();
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  if (!schema)
    throw Error(
      "Contract gateway did not become ready. Build first and ensure port 5197 is free.",
    );
  delete schema.servers;
  schema.paths = Object.fromEntries(
    Object.entries(schema.paths).filter(([key]) => key.startsWith("/api/ui/")),
  );
  function sorted(value) {
    return Array.isArray(value)
      ? value.map(sorted)
      : value && typeof value === "object"
        ? Object.fromEntries(
            Object.keys(value)
              .sort()
              .map((key) => [key, sorted(value[key])]),
          )
        : value;
  }
  schema = sorted(schema);
  const schemaText = JSON.stringify(schema, null, 2) + "\n";
  const types =
    "// Generated from the gateway OpenAPI contract. Run scripts/contracts.ps1 to update.\n" +
    astToString(await openapiTS(schema));
  for (const [relative, content] of [
    ["contracts/gateway.openapi.json", schemaText],
    ["apps/gameplay/src/app/api/schema.d.ts", types],
  ]) {
    const target = path.join(root, relative);
    if (check) {
      const existing = await readFile(target, "utf8");
      if (
        existing.replaceAll("\r\n", "\n") !== content.replaceAll("\r\n", "\n")
      )
        throw Error(
          `${relative} is stale. Run scripts/contracts.ps1 and review/commit the contract change.`,
        );
    } else {
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, content);
    }
  }
  console.log(
    check
      ? "PASS: generated schema/client types match the backend."
      : "Generated gateway OpenAPI schema and client types.",
  );
} finally {
  if (child.pid) {
    try {
      execFileSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], {
        windowsHide: true,
        stdio: "ignore",
      });
    } catch {}
  }
}
