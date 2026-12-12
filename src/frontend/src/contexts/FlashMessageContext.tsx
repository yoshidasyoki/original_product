import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

import type { FlashMessage, FlashMessageType } from "../types/flashMessage";

type FlashMessageContextType = {
  flashMessage: FlashMessage | null;
  showFlashMessage: (type: FlashMessageType, message: string) => void;
  clearFlashMessage: () => void;
};

const FlashMessageContext = createContext<FlashMessageContextType | null>(null);

export function FlashMessageProvider({ children }: { children: ReactNode }) {
  const [flashMessage, setFlashMessage] = useState<FlashMessage | null>(null);

  // メッセージを表示
  function showFlashMessage(type: FlashMessageType, message: string) {
    setFlashMessage({ type, message });
  }

  // メッセージを削除
  function clearFlashMessage() {
    setFlashMessage(null);
  }

  // 一定時間表示後はメッセージを削除
  useEffect(() => {
    if (!flashMessage) return;

    const timer = setTimeout(() => {
      setFlashMessage(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [flashMessage]);

  return (
    <FlashMessageContext.Provider
      value={{
        flashMessage,
        showFlashMessage,
        clearFlashMessage,
      }}
    >
      {children}
    </FlashMessageContext.Provider>
  );
}

export function useFlashMessage() {
  const context = useContext(FlashMessageContext);

  if (!context) {
    throw new Error("useFlashMessage must be used within FlashMessageProvider");
  }

  return context;
}
