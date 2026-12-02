
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const PaginationDemo = ({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}: PaginationProps) => {

  
const getPages = () => {
  if (totalPages <= 7) {
    return Array.from(
      { length: totalPages },
      (_, index) => index + 1
    );
  }

  // Starting pages
  if (currentPage <= 6) {
    return [1, 2, 3, 4, 5, 6, "...", totalPages] as const;
  }

  // Last pages
  if (currentPage >= totalPages - 5) {
    return [
      1,
      "...",
      totalPages - 5,
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ] as const;
  }

  // Middle pages
  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ] as const;
};


  return (
    <div className="ux4g-pagination-wrapper ux4g-d-flex ux4g-ai-center ux4g-jc-center">

      <div className="ux4g-pagination">

        <button
          type="button"
          className="ux4g-page-nav prev"
          aria-label="Previous page"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
        >
          <ChevronLeft size={20} />
        </button>

        {getPages().map((page, index) => (

          page === "..." ? (

            <span
              key={`dots-${index}`}
              className="ux4g-page-number ux4g-page-number-more"
            >
              ...
            </span>

          ) : (

            <button
              key={page}
              type="button"
              className={`ux4g-page-number ${
                currentPage === page ? "active" : ""
              }`}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>

          )

        ))}

        <button
          type="button"
          className="ux4g-page-nav next"
          aria-label="Next page"
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => onPageChange(currentPage + 1)}
          style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
        >
          <ChevronRight size={20} />
        </button>

      </div>

      <div className="ux4g-page-size">

        <span>Showing</span>

        <div className="ux4g-page-size-select-wrapper">

          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
        
          </select>

        </div>

        <span>of {totalItems} items</span>

      </div>

    </div>
  );
};

export default PaginationDemo;
