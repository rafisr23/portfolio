import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

const FOCUSABLE = 'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

// Dialogs can stack (the screen viewer opens on top of a project's details).
// Only the top-most one reacts to Escape and Tab.
const openStack = [];

// Mount only while open. Handles Escape, focus trap, scroll lock and focus return.
// Put `data-autofocus` on the element that should receive focus when it opens.
// `bare` drops the panel styling and uses a dark full-screen backdrop (for the screen viewer).
export default function Modal({ onClose, labelledBy, label, bare = false, className = '', children }) {
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const token = {};
    openStack.push(token);
    const previous = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector('[data-autofocus]')?.focus();

    const onKeyDown = (event) => {
      if (openStack[openStack.length - 1] !== token) return;
      if (event.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      const items = [...panelRef.current.querySelectorAll(FOCUSABLE)];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      openStack.splice(openStack.indexOf(token), 1);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  // Rendered into <body> so it never inherits a section's tone band.
  return createPortal(
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${bare ? '' : 'p-3 sm:p-6'}`}>
      <div
        className={`absolute inset-0 animate-fadeIn ${bare ? 'bg-black/85 backdrop-blur-lg' : 'bg-black/40 backdrop-blur-md'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-label={label}
        className={`relative animate-fadeIn ${bare ? '' : 'rounded-2xl border border-rule bg-paper shadow-2xl'} ${className}`}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}
