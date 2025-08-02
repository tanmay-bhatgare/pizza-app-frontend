import {Button} from "@/components";

const Pagination = ({ total, page, limit, onPageChange }) => {
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  return (
    <div className="flex gap-2 justify-center mt-6">
      <Button
        text="Prev"
        onClick={() => onPageChange(page - 1)}
        styles="disabled:opacity-50"
        disabled={page === 1}
      />
      {[...Array(totalPages)].map((_, index) => {
        const pageNum = index + 1;
        return (
          <Button
            text={pageNum}
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
          />
        );
      })}
      <Button
        text="Next"
        onClick={() => onPageChange(page + 1)}
        styles="disabled:opacity-50"
        disabled={page === totalPages}
      />
    </div>
  );
};

export default Pagination;
