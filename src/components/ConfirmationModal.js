'use client';

import { X } from 'lucide-react';

export default function ConfirmationModal({ title, message, onConfirm, onCancel, isOpen, isDangerous = false }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onCancel} id="confirmation-modal-backdrop">
      <div className="confirmation-modal" onClick={(e) => e.stopPropagation()}>
        <div className="confirmation-modal__header">
          <h2 className="confirmation-modal__title">{title}</h2>
          <button className="confirmation-modal__close" onClick={onCancel} aria-label="Close">
            <X size={24} />
          </button>
        </div>

        <div className="confirmation-modal__body">
          <p>{message}</p>
        </div>

        <div className="confirmation-modal__footer">
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button
            className={`btn ${isDangerous ? 'btn-danger' : 'btn-primary'}`}
            onClick={onConfirm}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
