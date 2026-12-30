import { useContext } from "react";
import { ModalContext } from "./ModalContext";

export const useModal = () => {
  const context = useContext(ModalContext);

  if (context === undefined) {
    throw new Error("useModal debe ser usado dentro de un ModalProvider");
  }

  return context;
};
