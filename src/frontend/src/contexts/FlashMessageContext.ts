import { createContext, useContext } from "react";
import type { FlashMessage, FlashMessageType } from "../types/flashMessage";

type FlashMessageContextType = {
  flashMessage: FlashMessage | null;
  showFlashMessage: (type: FlashMessageType, message: string) => void;
  clearFlashMessage: () => void;
};

export const FlashMessageContext = createContext<FlashMessageContextType | null>(null);

export function useFlashMessage() {
  const context = useContext(FlashMessageContext);

  if (!context) {
    throw new Error("useFlashMessage must be used within FlashMessageProvider");
  }

  return context;
}
