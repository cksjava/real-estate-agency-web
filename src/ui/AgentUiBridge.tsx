import { useEffect } from "react";
import { useUiActions } from "./UiActionsContext";
import { publishUiCommand, subscribeUiCommand } from "./uiBus";
import { useUiRuntime } from "./UiRuntimeContext";

export function AgentUiBridge() {
  const ui = useUiActions();
  const runtime = useUiRuntime();

  useEffect(() => {
    // This listens to UiCommands and executes them in your app.
    return subscribeUiCommand((cmd) => {
      switch (cmd.type) {
        case "setSearchCriteria":
          // For now: route to /search with query params that reflect criteria.
          // We'll use goSearchResults with criteria and let /search read query params.
          ui.goSearchResults(cmd.payload.criteria);
          break;

        case "showSearchResults":
          // Route to /search with criteria; results are already shown by page's mock data.
          // Later: you can store results in state; for now keep it navigational.
          ui.goSearchResults(cmd.payload.criteria);
          break;

        case "openProperty":
          ui.openProperty(cmd.payload.propertyId);
          break;

        case "scrollToSection":
          ui.scrollToSection(cmd.payload.sectionId);
          break;

        case "setGalleryIndex":
          runtime.setGalleryIndex(cmd.payload.index);
          break;

        case "showBookingForm":
          runtime.openBooking(cmd.payload.propertyId);
          break;

        case "showToast":
          runtime.showToast(cmd.payload.message);
          break;

        default:
          break;
      }
    });
  }, [ui, runtime]);

  // This component renders nothing.
  return null;
}

/**
 * Helper for LiveKit widget: call this from RPC handlers.
 */
export function agentRpcDispatch(type: any, payload: any) {
  publishUiCommand({ type, payload } as any);
}
