import { useRef, type FormEvent } from "react";
import { Icon } from "./Icon";

export type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  sticky?: boolean;
  autoFocus?: boolean;
  inputId?: string;
};

export function SearchField({
  value,
  onChange,
  onSubmit,
  placeholder = "Cari masalah hidupmu… (mis. hp, hutang, masuk angin, terserah)",
  sticky = false,
  autoFocus = false,
  inputId = "global-search-input",
}: SearchFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit?.(value);
  };

  const handleClear = () => {
    onChange("");
    inputRef.current?.focus();
  };

  return (
    <form className={`search-bar${sticky ? " sticky" : ""}`} role="search" onSubmit={handleSubmit}>
      <div className="search-field card">
        <label htmlFor={inputId} className="search-icon" aria-label="Cari di Kitab, Kutipan, dan Kisah">
          <Icon name="search" />
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          className="search-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Kata kunci pencarian"
        />
        {value ? (
          <button
            type="button"
            className="icon-btn search-clear"
            onClick={handleClear}
            aria-label="Hapus pencarian"
            title="Hapus pencarian"
          >
            <Icon name="close" />
          </button>
        ) : (
          <kbd className="search-kbd" aria-hidden="true" title="Tekan / untuk mencari">
            /
          </kbd>
        )}
      </div>
    </form>
  );
}
