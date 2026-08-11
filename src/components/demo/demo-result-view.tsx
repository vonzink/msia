import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { UnavailableState } from "@/components/states/unavailable-state";
import type { DemoResult } from "@/lib/integrations/types";

export function DemoResultView<T>({
  result,
  emptyTitle,
  children,
}: {
  result: DemoResult<T>;
  emptyTitle: string;
  children: (data: T, demoReference: string) => React.ReactNode;
}) {
  switch (result.status) {
    case "success":
      return children(result.data, result.demoReference);
    case "empty":
      return <EmptyState title={emptyTitle} />;
    case "unavailable":
      return <UnavailableState reason={result.reason} />;
    case "error":
      return <ErrorState message={result.message} />;
  }
}
