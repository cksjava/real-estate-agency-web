import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { AppRouter } from "./routes/AppRouter";
import { createUiActions } from "./ui/uiActions";
import { UiActionsProvider } from "./ui/UiActionsContext";
import { VoiceAgentWidget } from "./components/voice/VoiceAgentWidget";
import { UiRuntimeProvider } from "./ui/UiRuntimeContext";
import { AgentUiBridge } from "./ui/AgentUiBridge";
import { BookingDrawer } from "./components/booking/BookingDrawer";
import { ToastHost } from "./components/ui/ToastHost";

export default function App() {
  const navigate = useNavigate();
  const [focusedPropertyId, setFocusedPropertyId] = useState<string | null>(null);

  const ui = useMemo(() => {
    return createUiActions({
      navigate,
      setFocusedPropertyId,
    });
  }, [navigate]);

  // focusedPropertyId will be used by SearchResultsPage (map/list highlight)
  // For now we keep it in App; later we can move into a richer store.

  return (
    <>
      <UiActionsProvider value={ui}>
        <UiRuntimeProvider>
          <AppLayout>
            <AppRouter />
          </AppLayout>
          <AgentUiBridge />
          <VoiceAgentWidget />
          <ToastHost />
          <BookingDrawer />
          {/* Lightweight global debug hook (remove later) */}
          <div className="hidden" data-focused-property-id={focusedPropertyId ?? ""} />
        </UiRuntimeProvider>
      </UiActionsProvider>
    </>
  );
}
