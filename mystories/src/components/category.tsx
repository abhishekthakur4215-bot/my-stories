
"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

interface MultiselectProps {
  selectedCategories: string[];
  onChange: (categories: string[]) => void;
}

const categories = [
  "Volunteering",
  "Experiential Learning",
  "Skill Development",
  "Youth Leadership",
  "Innovation & Entrepreneurship",
  "Community Development",
  "Environment & Sustainability",
  "Health & Wellness",
  "Sports & Fitness",
  "Arts, Culture & Heritage",
  "Government Campaigns",
  "Success & Achievements",
];

const Multiselect = ({
  selectedCategories,
  onChange,
}: MultiselectProps) => {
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

  const handleChange = (category: string) => {
    if (selectedCategories.includes(category)) {
      onChange(
        selectedCategories.filter((item) => item !== category)
      );
    } else {
      onChange([...selectedCategories, category]);
    }
  };

  return (
    <div
      className="ux4g-relative ux4g-d-flex ux4g-flex-column ux4g-gap-y-2xs"
      ref={containerRef}
    >

      <div
        className={`ux4g-dropdown ux4g-dropdown-default ux4g-dropdown-selection ux4g-dropdown-multi ux4g-dropdown-m ux4g-w-100 ${
          isOpen ? "is-open" : ""
        }`}
      >

        {/* Dropdown Button */}
        <button
          type="button"
          aria-label="Select categories"
          aria-expanded={isOpen}
          className="ux4g-dropdown-control category-chip-control"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="ux4g-dropdown-value category-chip-wrapper">

            {selectedCategories.length === 0 ? (
              <span className="ux4g-dropdown-text">
                Category
              </span>
            ) : (
              <span className="category-selected-text">
  {selectedCategories.join(", ")}
</span>
            )}

          </span>

          <span aria-hidden className="ux4g-dropdown-caret" style={{ display: "inline-flex", alignItems: "center" }}>
            <ChevronDown size={18} />
          </span>
        </button>

        {/* Dropdown Options */}
        {isOpen && (
          <div className="ux4g-dropdown-menu" role="listbox">

            {categories.map((category) => (
              <label
                key={category}
                className="ux4g-checkbox ux4g-checkbox-m ux4g-dropdown-option"
              >
                <input
                  className="ux4g-checkbox-input ux4g-dropdown-option-input"
                  type="checkbox"
                  value={category}
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleChange(category)}
                />

                <div className="ux4g-checkbox-control">
                  <span className="ux4g-checkmark"></span>
                </div>

                <div className="ux4g-checkbox-content">
                  <div className="ux4g-checkbox-header">
                    <span className="ux4g-checkbox-label">
                      {category}
                    </span>
                  </div>
                </div>
              </label>
            ))}

          </div>
        )}
      </div>
    </div>
  );
};

export default Multiselect;
