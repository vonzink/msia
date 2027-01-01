import { DemoBanner } from "@/components/demo/demo-banner";
import { DemoPortalNavigation } from "@/components/demo/demo-portal-navigation";
import { SampleClientHeader } from "@/components/demo/sample-client-header";

export function DemoPortalShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper">
      <DemoBanner />
      <div className="grid lg:grid-cols-[17rem_minmax(0,1fr)]">
        <DemoPortalNavigation />
        <div className="min-w-0">
          <SampleClientHeader />
          <main
            id="main-content"
            tabIndex={-1}
            className="px-5 py-8 sm:px-8 lg:px-10 lg:py-10"
          >
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>
          <footer className="border-t border-pine/12 bg-white px-5 py-5 text-center text-xs leading-5 text-ink/58 sm:px-8">
            Fictional demonstration only. No information is sent or stored, and
            no insurance action occurs.
          </footer>
        </div>
      </div>
    </div>
  );
}
