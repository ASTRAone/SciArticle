import { memo, useMemo, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

import { Icon } from '../Icon';

type Props = {
  url: string;
};

const PDFViewer = memo(({ url }: Props) => {
  pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
  const [maxNumPage, setMaxNumPage] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  const file = useMemo(() => ({ url }), [url]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onPdfSuccess = (e: any) => {
    setMaxNumPage(e._pdfInfo.numPages);
  };

  const prevPage = () => {
    setPageNumber((prev) => prev - 1);
  };

  const nextPage = () => {
    setPageNumber((prev) => prev + 1);
  };

  return (
    url && (
      <div className="flex justify-center items-center flex-col">
        <div className="flex justify-center items-center gap-[10px] cursor-pointer">
          {pageNumber != 1 && (
            <div onClick={prevPage}>
              <Icon
                type="left-arrow"
                size="sm"
                className="cursor-pointer"
              />{' '}
            </div>
          )}
          {maxNumPage !== null ? `${pageNumber}/${maxNumPage}` : 'Узнаем количество страниц...'}
          {maxNumPage && pageNumber < maxNumPage && (
            <div onClick={nextPage}>
              <Icon
                type="right-arrow"
                size="sm"
                className="cursor-pointer"
              />
            </div>
          )}
        </div>
        <Document
          file={file}
          onLoadSuccess={onPdfSuccess}
          onLoadError={(e) => console.log(e)}
          loading="Пожалуйста, подождите, пока грузится PDF-страница..."
        >
          <Page
            width={400}
            renderAnnotationLayer={false}
            renderTextLayer={false}
            scale={1.8}
            pageNumber={pageNumber}
          />
        </Document>
      </div>
    )
  );
});

PDFViewer.displayName = 'PDFViewer';

export default PDFViewer;
