

"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface SelectProps {
  selectedType: string;
  onChange: (type: string) => void;
}

const storyTypes = ["Blog", "Article", "Podcast"];

const Select = ({ selectedType, onChange }: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="ux4g-md-col-4" ref={containerRef}>
      <div className="ux4g-relative ux4g-d-flex ux4g-flex-column ux4g-gap-y-2xs">
        <div
          className={`ux4g-dropdown ux4g-dropdown-default ux4g-dropdown-selection ux4g-dropdown-single ux4g-dropdown-m ${
            isOpen ? "is-open" : ""
          }`}
        >
          <button
            aria-label="Filter by story type"
            aria-expanded={isOpen}
            className="ux4g-dropdown-control"
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="ux4g-dropdown-value">
              <span className="ux4g-dropdown-text">
                {selectedType || "Type"}
              </span>
            </span>
            <span aria-hidden className="ux4g-dropdown-caret" style={{ display: "inline-flex", alignItems: "center" }}>
              <ChevronDown size={18} />
            </span>
          </button>

          {isOpen && (
            <div className="ux4g-dropdown-menu" role="listbox">
              <ul className="ux4g-list ux4g-list-default ux4g-list-m">
                <li
                  className="ux4g-list-item"
                  role="option"
                  aria-selected={selectedType === ""}
                >
                  <button
                    className="ux4g-list-item-row ux4g-dropdown-single-option"
                    type="button"
                    onClick={() => {
                      onChange("");
                      setIsOpen(false);
                    }}
                  >
                    <span className="ux4g-list-item-start">All Types</span>
                    {selectedType === "" && (
                      <span
                        aria-hidden
                        className="ux4g-list-item-end ux4g-dropdown-single-check"
                        style={{ display: "inline-flex", alignItems: "center" }}
                      >
                        <Check size={16} />
                      </span>
                    )}
                  </button>
                </li>
                {storyTypes.map((type) => (
                  <li
                    key={type}
                    className="ux4g-list-item"
                    role="option"
                    aria-selected={selectedType === type}
                  >
                    <button
                      className="ux4g-list-item-row ux4g-dropdown-single-option"
                      type="button"
                      onClick={() => {
                        onChange(type);
                        setIsOpen(false);
                      }}
                    >
                      <span className="ux4g-list-item-start">{type}</span>
                      {selectedType === type && (
                        <span
                          aria-hidden
                          className="ux4g-list-item-end ux4g-dropdown-single-check"
                          style={{ display: "inline-flex", alignItems: "center" }}
                        >
                          <Check size={16} />
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Select;