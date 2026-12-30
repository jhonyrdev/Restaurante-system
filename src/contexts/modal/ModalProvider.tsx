import React, { useState, useCallback } from "react";
import { ModalContext, type ModalOptions } from "./ModalContext";
import { Modal } from "../../components/commons/modal";

interface ModalProviderProps {
  children: React.ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useState<React.ReactNode>(null);
  const [options, setOptions] = useState<ModalOptions>({});

  const openModal = useCallback(
    (modalContent: React.ReactNode, modalOptions: ModalOptions = {}) => {
      setContent(modalContent);
      setOptions(modalOptions);
      setIsOpen(true);
    },
    [],
  );

  const closeModal = useCallback(() => {
    setIsOpen(false);
    // Delay clearing content to allow animation
    setTimeout(() => {
      setContent(null);
      setOptions({});
    }, 200);
  }, []);

  return (
    <ModalContext.Provider value={{ openModal, closeModal, isOpen }}>
      {children}
      <Modal
        isOpen={isOpen}
        onClose={closeModal}
        title={options.title}
        size={options.size}
        showCloseButton={options.showCloseButton}
        closeOnOverlayClick={options.closeOnOverlayClick}
      >
        {content}
      </Modal>
    </ModalContext.Provider>
  );
};
