import type { DemoResult, DemoScenario } from "@/lib/integrations/types";

export const DEMO_LATENCY_MS = 180;

const demoScenarios = ["success", "empty", "unavailable", "error"] as const;

type DemoSearchParams = Readonly<{
  scenario?: string | readonly string[];
}>;

export function isDemoScenario(value: unknown): value is DemoScenario {
  return (
    typeof value === "string" && demoScenarios.includes(value as DemoScenario)
  );
}

export async function scenarioFromSearchParams(
  searchParams: Promise<DemoSearchParams> | undefined,
  environment = process.env.NODE_ENV,
): Promise<DemoScenario> {
  if (environment === "production" || !searchParams) return "success";

  const value = (await searchParams).scenario;
  const candidate = Array.isArray(value) ? value[0] : value;
  return isDemoScenario(candidate) ? candidate : "success";
}

async function waitForDemoLatency(): Promise<void> {
  if (process.env.NODE_ENV === "test") return;
  await new Promise<void>((resolve) => setTimeout(resolve, DEMO_LATENCY_MS));
}

export async function resolveDemoScenario<T>(
  data: T,
  scenario: DemoScenario = "success",
  demoReference = "DEMO-PREVIEW",
): Promise<DemoResult<T>> {
  await waitForDemoLatency();

  switch (scenario) {
    case "success":
      return { status: "success", data, demoReference };
    case "empty":
      return { status: "empty", data: null };
    case "unavailable":
      return {
        status: "unavailable",
        data: null,
        reason: "This connection is unavailable in the demonstration.",
      };
    case "error":
      return {
        status: "error",
        data: null,
        message: "This demo view could not be loaded. Please try again.",
      };
  }
}
