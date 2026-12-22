import { useState, useEffect } from "react";
import type { ReactNode } from "react";

import type { FlashMessage, FlashMessageType } from "../types/flashMessage";
import { FlashMessageContext } from "./FlashMessageContext";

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
