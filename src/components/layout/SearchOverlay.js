'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';

export default function SearchOverlay({ isOpen, onClose }) {
  const inputRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

  const popularSearches = ['Linen Shirt', 'Summer Dress', 'Blazer', 'Denim', 'Cashmere', 'Kurti'];

  const handleSearch = (query) => {
    router.push(`/shop?search=${encodeURIComponent(query)}`);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = inputRef.current?.value?.trim();
    if (query) handleSearch(query);
  };

  return (
    <div className={`search-overlay ${isOpen ? 'search-overlay--open' : ''}`} id="search-overlay">
      <button className="search-overlay__close btn-icon" onClick={onClose} aria-label="Close search" id="search-close">
        <X size={24} />
      </button>

      <div className="search-overlay__input-wrapper">
        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            className="search-overlay__input"
            placeholder="Search for products..."
            id="search-input"
          />
        </form>
      </div>

      <div className="search-overlay__suggestions">
        <p className="search-overlay__suggestion-title">Popular Searches</p>
        <div className="search-overlay__suggestion-list">
          {popularSearches.map((term) => (
            <button
              key={term}
              className="search-overlay__suggestion-tag"
              onClick={() => handleSearch(term)}
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
