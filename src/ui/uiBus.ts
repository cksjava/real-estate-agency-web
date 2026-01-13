export type UiCommand =
  | { type: "setSearchCriteria"; payload: { criteria: any } }
  | { type: "showSearchResults"; payload: { criteria: any; results: any[] } }
  | { type: "openProperty"; payload: { propertyId: string } }
  | { type: "scrollToSection"; payload: { sectionId: string } }
  | { type: "setGalleryIndex"; payload: { index: number } }
  | { type: "showBookingForm"; payload: { propertyId: string } }
  | { type: "showToast"; payload: { message: string } };

type Listener = (cmd: UiCommand) => void;

const listeners = new Set<Listener>();

export function publishUiCommand(cmd: UiCommand) {
  listeners.forEach((fn) => fn(cmd));
}

export function subscribeUiCommand(fn: Listener): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn); // IMPORTANT: ignore boolean return
  };
}
