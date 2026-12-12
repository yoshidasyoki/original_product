export type FlashMessageType = "success" | "error";

export type FlashMessage = {
  type: FlashMessageType;
  message: string;
};
