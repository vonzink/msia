import type { DemoResult, DemoScenario } from "@/lib/integrations/types";

export const DEMO_LATENCY_MS = 180;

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
