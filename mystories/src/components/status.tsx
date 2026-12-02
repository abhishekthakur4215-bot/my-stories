

"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

interface SingleselectProps {
  selectedStatus: string;
  onChange: (status: string) => void;
}

const statuses = [
  "Published",
  "Unpublished",
  "Draft",
  "Pending",
  "Rejected",
];

const Singleselect = ({ selectedStatus, onChange }: SingleselectProps) => {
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
    <div
      className="ux4g-relative ux4g-d-flex ux4g-flex-column ux4g-gap-y-2xs"
      ref={containerRef}
    >
      <div
        className={`ux4g-dropdown ux4g-dropdown-default ux4g-dropdown-selection ux4g-dropdown-single ux4g-dropdown-m ux4g-w-100 ${
          isOpen ? "is-open" : ""
        }`}
      >
        <button
          aria-label="Filter by status"
          aria-expanded={isOpen}
          className="ux4g-dropdown-control"
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="ux4g-dropdown-value">
            <span className="ux4g-dropdown-text">
              {selectedStatus || "Status"}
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
                aria-selected={selectedStatus === ""}
              >
                <button
                  className="ux4g-list-item-row ux4g-list-select-item ux4g-dropdown-single-option"
                  type="button"
                  onClick={() => {
                    onChange("");
                    setIsOpen(false);
                  }}
                >
                  <span className="ux4g-list-item-start">All Statuses</span>
                </button>
              </li>
              {statuses.map((status) => (
                <li
                  key={status}
                  className="ux4g-list-item"
                  role="option"
                  aria-selected={selectedStatus === status}
                >
                  <button
                    className="ux4g-list-item-row ux4g-list-select-item ux4g-dropdown-single-option"
                    type="button"
                    onClick={() => {
                      onChange(status);
                      setIsOpen(false);
                    }}
                  >
                    <span className="ux4g-list-item-start">{status}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Singleselect;