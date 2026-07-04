import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function NavSearch() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Collapse the field whenever the user navigates away from /search.
  useEffect(() => {
    if (location.pathname !== '/search') {
      setOpen(false);
      setValue('');
    }
  }, [location.pathname]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (value.trim()) navigate(`/search?q=${encodeURIComponent(value.trim())}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex items-center rounded-md border transition-all duration-300 ease-cinematic ${
        open
          ? 'w-40 border-bone-faint bg-ink-900 px-3 py-1.5 sm:w-64'
          : 'w-9 border-transparent bg-transparent px-1.5 py-1.5'
      }`}
    >
      <button
        type={open ? 'submit' : 'button'}
        onClick={() => !open && setOpen(true)}
        aria-label="Search titles"
        className="text-bone-muted transition-colors hover:text-bone"
      >
        <Search size={18} />
      </button>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Titles, genres…"
        aria-label="Search titles or genres"
        className={`ml-2 flex-1 bg-transparent text-sm text-bone placeholder:text-bone-faint focus:outline-none ${
          open ? 'block' : 'hidden'
        }`}
      />
      {open && (
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setValue('');
          }}
          aria-label="Close search"
          className="text-bone-faint transition-colors hover:text-bone"
        >
          <X size={16} />
        </button>
      )}
    </form>
  );
}
