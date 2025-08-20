import React from 'react';
import classNames from 'classnames';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <nav aria-label="Pagination Navigation" className="flex items-center justify-between">
      <ul className="inline-flex -space-x-px">
        <li>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2"
            aria-label="Previous Page"
          >
            Previous
          </button>
        </li>
        {Array.from({ length: totalPages }, (_, i) => (
          <li key={i}>
            <button
              onClick={() => handlePageChange(i + 1)}
              className={classNames(
                'px-3 py-2 border',
                {
                  'bg-blue-500 text-white': currentPage === i + 1,
                  'bg-white text-blue-500': currentPage !== i + 1
                }
              )}
              aria-current={currentPage === i + 1 ? 'page' : undefined}
            >
              {i + 1}
            </button>
          </li>
        ))}
        <li>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-2 border rounded-r-md focus:outline-none focus:ring-2"
            aria-label="Next Page"
          >
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;