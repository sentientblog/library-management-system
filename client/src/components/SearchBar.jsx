import { useState, useEffect } from 'react';

export default function SearchBar({ onSearch, delay = 400 }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    // Debounce: wait `delay` ms after the last keystroke, then notify parent.
    const timer = setTimeout(() => onSearch(value.trim()), delay);
    return () => clearTimeout(timer); // cleanup on every change/unmount
  }, [value, delay, onSearch]);

  return (
    <input
      type="search"
      placeholder="Search title or author..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      style={{ flex: 1, padding: 8 }}
    />
  );
}
