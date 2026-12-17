// Certificate viewer: a modal dialog that opens from a "view certificate" button in the
// training timeline. Closes on the X, Escape and a backdrop click, traps focus while open
// and hands focus back to the button that opened it.
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

export default function CertificateDialog({ certificate, title, date, labels, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const openerRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    openerRef.current = document.activeElement;
    const root = document.documentElement;
    const body = document.body;
    const scrollbar = window.innerWidth - root.clientWidth;
    const before = {
      rootOverflow: root.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPad: body.style.paddingInlineEnd,
    };

    // Lock the page behind the dialog without letting the content jump when the scrollbar goes.
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingInlineEnd = `${scrollbar}px`;

    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const nodes = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE)).filter(
        (node) => node.offsetWidth > 0 || node.offsetHeight > 0,
      );
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (!dialogRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      root.style.overflow = before.rootOverflow;
      body.style.overflow = before.bodyOverflow;
      body.style.paddingInlineEnd = before.bodyPad;
      const opener = openerRef.current;
      if (opener && typeof opener.focus === "function" && document.contains(opener)) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [onClose]);

  return (
    <div
      className="cert-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="cert-dialog" role="dialog" aria-modal="true" aria-labelledby="cert-dialog-title" ref={dialogRef}>
        <div className="cert-head">
          <div className="cert-head-text">
            <p className="cert-kicker">{labels.eyebrow}</p>
            <h2 className="cert-title" id="cert-dialog-title">{title}</h2>
            <p className="cert-date">{date}</p>
          </div>
          <button type="button" className="cert-close" ref={closeRef} onClick={onClose} aria-label={labels.close}>
            <X size={18} />
          </button>
        </div>

        <div className="cert-body">
          {failed ? (
            <p className="cert-note cert-note-error">{labels.error}</p>
          ) : (
            <>
              <img
                className="cert-image"
                src={certificate.image}
                alt={certificate.alt}
                onError={() => setFailed(true)}
              />
              <a className="cert-open" href={certificate.image} target="_blank" rel="noreferrer">
                {labels.openFull} <span aria-hidden="true">↗</span>
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
