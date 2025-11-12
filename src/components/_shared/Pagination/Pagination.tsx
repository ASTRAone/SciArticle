import ReactPaginate from 'react-paginate';

type Props = React.RefAttributes<HTMLDivElement> & {
  page: number;
  pages: number;
  onChangePage: (page: number) => void;
};

export const Pagination: React.FC<Props> = ({ pages, page, onChangePage }) => {
  const handleOnChangePage = (event: { selected: number }) => {
    const newPage = event.selected + 1;
    onChangePage?.(newPage);
  };

  return (
    <>
      {pages >= 2 && (
        <ReactPaginate
          breakLabel="..."
          nextLabel=">"
          previousLabel="<"
          onPageChange={handleOnChangePage}
          nextClassName="flex items-center"
          previousClassName="flex items-center"
          breakClassName="flex self-end"
          activeClassName="bg-primary-100 text-white px-4 py-2 rounded-md"
          containerClassName="flex gap-5"
          disabledClassName="bg-gray"
          marginPagesDisplayed={2}
          pageCount={pages}
          pageClassName="p-2"
          pageRangeDisplayed={2}
          forcePage={page - 1}
          previousLinkClassName="text-xs"
          nextLinkClassName="text-xs"
          renderOnZeroPageCount={null}
        />
      )}
    </>
  );
};
