import React from "react"; 
import { useEffect } from "react";

/**
 * @adhrnet/modal
 * Composant Modal réutilisable, générique et accessible.
 *
 * Props principales :
 * - isOpen (booléen) → contrôle l'affichage
 * - onClose (fonction) → callback de fermeture
 * - onOk (fonction) → callback bouton OK
 *
 * Options :
 * - title, message, children
 * - showCloseButton, okLabel, closeOnBackdropClick
 * - className, style, closeButtonStyle, actionsClassName, actionsStyle
 */
export function Modal({
  isOpen,
  onClose,
  onOk,
  title = "Modal",
  message = "",
  children,
  showCloseButton = true,
  okLabel = "OK",
  closeOnBackdropClick = true,
  // styles / classes personnalisables
  className = "",
  style = {},
  closeButtonStyle = {},
  actionsClassName = "",
  actionsStyle = {},
}) {
  if (!isOpen) return null;

  // Gestion clavier : Échap = fermer, Entrée = valider
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose?.();
      if (e.key === "Enter" && onOk) onOk();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onOk]);

  // Gestion clic sur le fond noir
  const handleBackdropClick = () => {
    if (closeOnBackdropClick) onClose?.();
  };

  // Rendu JSX
  return (
    <div
      className="modal-backdrop"
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog"
      aria-label={title || "Dialog"}
    >
      <div
        className={`modal ${className}`}
        style={style}
        onClick={(e) => e.stopPropagation()}
      >
        {/* === HEADER === */}
        <div className="modal-header">
          {title && <strong className="modal-title">{title}</strong>}

          {showCloseButton && (
            <button
              className="modal-close"
              style={closeButtonStyle}
              onClick={onClose}
              aria-label="Fermer"
              type="button"
            >
              ✕
            </button>
          )}
        </div>

        {/* === MESSAGE SIMPLE === */}
        {message && (
          <div className="modal-body">
            <p>{message}</p>
          </div>
        )}

        {/* === CONTENU PERSONNALISÉ === */}
        {children && <div className="modal-body">{children}</div>}

        {/* === ACTIONS & BOUTON OK === */}
        <div
          className={`modal-actions ${actionsClassName}`}
          style={actionsStyle}
        >
          {onOk && (
            <button
              className="btn-primary"
              type="button"
              onClick={onOk}
            >
              {okLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}