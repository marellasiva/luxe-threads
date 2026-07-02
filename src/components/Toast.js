'use client';

import { useEffect, useState } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!isVisible) return null;

  const icons = {
    success: <CheckCircle size={18} style={{ color: 'var(--color-success)', flexShrink: 0 }} />,
    error: <AlertCircle size={18} style={{ color: 'var(--color-error)', flexShrink: 0 }} />,
    info: <Info size={18} style={{ color: 'var(--color-info)', flexShrink: 0 }} />,
  };

  return (
    <div className={`toast toast--${type}`}>
      {icons[type]}
      <span className="toast__message">{message}</span>
      <button
        className="toast__close"
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}
