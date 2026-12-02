
"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

interface DatePickerProps {
  fromDate: string;
  toDate: string;
  onDateChange: (from: string, to: string) => void;
}

const formatDisplayDate = (date: string) =>
  date.split("-").reverse().join("/");

const DatePickerDemo = ({
  fromDate,
  toDate,
  onDateChange,
}: DatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempFromDate, setTempFromDate] = useState(fromDate);
  const [tempToDate, setTempToDate] = useState(toDate);
  const [dateError, setDateError] = useState("");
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

  const handleOpen = () => {
    setTempFromDate(fromDate);
    setTempToDate(toDate);
    setDateError("");
    setIsOpen((prev) => !prev);
  };

  const handleConfirm = () => {
    if (tempFromDate && tempToDate && tempFromDate > tempToDate) {
      setDateError("From date cannot be after To date.");
      return;
    }

    setDateError("");
    onDateChange(tempFromDate, tempToDate);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setTempFromDate(fromDate);
    setTempToDate(toDate);
    setDateError("");
    setIsOpen(false);
  };

  const getDisplayLabel = () => {
    if (fromDate && toDate) {
      return `${formatDisplayDate(fromDate)} - ${formatDisplayDate(toDate)}`;
    }
    if (fromDate) {
      return `From ${formatDisplayDate(fromDate)}`;
    }
    if (toDate) {
      return `Until ${formatDisplayDate(toDate)}`;
    }
    return "Date Range";
  };

  return (
    <div
      className="ux4g-relative ux4g-d-flex ux4g-flex-column ux4g-gap-y-2xs"
      ref={containerRef}
    >

      <div className="ux4g-dropdown ux4g-dropdown-default ux4g-dropdown-selection ux4g-dropdown-single ux4g-dropdown-m">

        <button
          aria-label="Select Date Range"
          aria-expanded={isOpen}
          className="ux4g-dropdown-control"
          type="button"
          onClick={handleOpen}
        >
          <span className="ux4g-dropdown-value">
            <span className="ux4g-dropdown-text">
              {getDisplayLabel()}
            </span>
          </span>

          <span aria-hidden className="ux4g-dropdown-caret" style={{ display: "inline-flex", alignItems: "center" }}>
            <ChevronDown size={18} />
          </span>
        </button>
      </div>

      {isOpen && (
        <div className="ux4g-date-range-popup">

          <div className="ux4g-date-range-field">
            <label htmlFor="fromDate">From</label>

            <input
              type="date"
              id="fromDate"
              className="ux4g-date-picker-input"
              value={tempFromDate}
              onChange={(e) => {
                setTempFromDate(e.target.value);
                setDateError("");

                if (tempToDate && e.target.value > tempToDate) {
                  setTempToDate("");
                }
              }}
            />
          </div>

          <div className="ux4g-date-range-field">
            <label htmlFor="toDate">To</label>

            <input
              type="date"
              id="toDate"
              className="ux4g-date-picker-input"
              value={tempToDate}
              min={tempFromDate || undefined}
              onChange={(e) => {
                setTempToDate(e.target.value);
                setDateError("");
              }}
            />
          </div>

          {dateError && (
            <p className="writtenstory-error">{dateError}</p>
          )}

          <div className="ux4g-date-range-actions">

            <button
              type="button"
              className="ux4g-btn-outline-neutral ux4g-btn-m"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              type="button"
              className="ux4g-btn-primary ux4g-btn-m"
              onClick={handleConfirm}
            >
              Confirm
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

export default DatePickerDemo;
