import { createPortal } from "react-dom";
import {type PropsWithChildren, type FC, useEffect} from "react";

interface ModalProps extends PropsWithChildren {
  onClose: () => void
}

export const Modal: FC<ModalProps> = ({ children, onClose }) => {

  useEffect(()=> {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return createPortal(
      <div className='fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center'>
        <div className='relative w-[90%] max-w-xl bg-neutral-900 text-white p-6 rounded-2xl shadow-lg animate-fadeIn'>
          <button
              onClick={onClose}
              className='absolute top-3 right-3 text-white text-xl hover:text-red-600 transition btn'
              aria-label='Close Modal'
            >
              x
          </button>
          <div className='flex justify-center items-center m-4'>
            {children}
          </div>
        </div>
      </div>,
      document.body
  );
};