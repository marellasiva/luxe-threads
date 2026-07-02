'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="announcement-bar" id="announcement-bar">
      <span className="announcement-bar__text">
        FREE SHIPPING ON ORDERS ABOVE ₹999 &nbsp;•&nbsp; NEW ARRIVALS EVERY WEEK &nbsp;•&nbsp; EASY 30-DAY RETURNS &nbsp;•&nbsp; FREE SHIPPING ON ORDERS ABOVE ₹999 &nbsp;•&nbsp; NEW ARRIVALS EVERY WEEK &nbsp;•&nbsp; EASY 30-DAY RETURNS
      </span>
      <button
        className="announcement-bar__close"
        onClick={() => setIsVisible(false)}
        aria-label="Dismiss announcement"
        id="announcement-close"
      >
        <X size={14} />
      </button>
    </div>
  );
}
