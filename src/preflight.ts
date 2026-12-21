import { readdir, readFile, access } from "node:fs/promises";
import { join } from "node:path";
import { constants } from "node:fs";
import { tryResolveExecutable } from "./executables.ts";

export interface PreflightCheck {
  name: string;
  ok: boolean;
  detail: string;
}

export interface PreflightResult {
  ok: boolean;
  checks: PreflightCheck[];
}

function parseVersion(versionString: string): [number, number, number] {
  const match = versionString.match(/^v(\d+)\.(\d+)\.(\d+)/);
  if (!match) {
    throw new Error(`Invalid version string: ${versionString}`);
  }
  return [parseInt(match[1], 10), parseInt(match[2], 10), parseInt(match[3], 10)];
}

function checkNodeVersion(): PreflightCheck {
  try {
    const [major, minor, patch] = parseVersion(process.version);
    const [reqMajor, reqMinor, reqPatch] = [22, 18, 0];

    const ok =
      major > reqMajor ||
      (major === reqMajor && minor > reqMinor) ||
      (major === reqMajor && minor === reqMinor && patch >= reqPatch);

    return {
      name: "Node.js version",
      ok,
      detail: ok
        ? `${process.version} satisfies >=22.18.0`
        : `${process.version} does not satisfy >=22.18.0`,
    };
  } catch (err) {
    return {
      name: "Node.js version",
      ok: false,
      detail: `Failed to check version: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

async function checkOmegaScope(): Promise<PreflightCheck> {
  try {
    const packagePath = join(process.cwd(), "package.json");
    const content = await readFile(packagePath, "utf8");
    const pkg = JSON.parse(content);

    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    const hasOmegaPrefix = Object.keys(deps).some((key) => key.startsWith("@omega/"));
    const omegaPackages = Object.keys(deps).filter((key) => key.includes("omega"));
    const omegaNotFutureAgi = omegaPackages.filter(
      (key) => !key.startsWith("@future-agi/")
    );

    const ok = !hasOmegaPrefix && omegaNotFutureAgi.length === 0;
    let detail = "";

    if (hasOmegaPrefix) {
      detail = "Found @omega/ packages (should use @future-agi/omega-* only)";
    } else if (omegaNotFutureAgi.length > 0) {
      detail = `Found non-@future-agi omega packages: ${omegaNotFutureAgi.join(", ")}`;
    } else {
      detail = "All omega packages use @future-agi scope";
    }

    return { name: "Omega scope check", ok, detail };
  } catch (err) {
    return {
      name: "Omega scope check",
      ok: false,
      detail: `Failed to check: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

async function checkTicketsExists(): Promise<PreflightCheck> {
  try {
    const ticketsDir = join(process.cwd(), "tickets");
    const files = await readdir(ticketsDir);
    const featFiles = files.filter((f) => f.match(/^FEAT-.*\.md$/));

    const ok = featFiles.length > 0;
    return {
      name: "tickets/ FEAT-*.md files",
      ok,
      detail: ok ? `Found ${featFiles.length} FEAT-*.md files` : "No FEAT-*.md files found",
    };
  } catch (err) {
    return {
      name: "tickets/ FEAT-*.md files",
      ok: false,
      detail: `Failed to check: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

async function checkTargetPackageJson(): Promise<PreflightCheck> {
  try {
    const targetPath = join(process.cwd(), "target", "package.json");
    await access(targetPath, constants.F_OK);
    return {
      name: "target/package.json exists",
      ok: true,
      detail: "target/package.json found",
    };
  } catch {
    return {
      name: "target/package.json exists",
      ok: false,
      detail: "target/package.json not found",
    };
  }
}

function checkTirionCli(): PreflightCheck {
  const isDryRun = process.env.MOONLIGHTER_DRY_RUN === "1";

  if (isDryRun) {
    return {
      name: "tirion CLI",
      ok: true,
      detail: "dry-run",
    };
  }

  const tirionPath = tryResolveExecutable("tirion");
  if (tirionPath) {
    return {
      name: "tirion CLI",
      ok: true,
      detail: `tirion found at ${tirionPath}`,
    };
  }
  return {
    name: "tirion CLI",
    ok: false,
    detail: "tirion not found in allowlisted install locations",
  };
}

export async function runPreflight(): Promise<PreflightResult> {
  const checks: PreflightCheck[] = [
    checkNodeVersion(),
    await checkOmegaScope(),
    await checkTicketsExists(),
    await checkTargetPackageJson(),
    checkTirionCli(),
  ];

  return {
    ok: checks.every((c) => c.ok),
    checks,
  };
}
