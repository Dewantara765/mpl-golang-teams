
import { Link } from "react-router-dom";

interface PaginationProps {
    page: number;
    total_pages: number;
    pages: (number | "...")[];
    order: string;
    baseUrl: string;
}

const Pagination = ({
    page,
    total_pages,
    pages,
    order,
    baseUrl,
}: PaginationProps) => {

    const getPageUrl = (pageNumber: number) => {
        return `${baseUrl}?page=${pageNumber}&order=${order}`;
    };

    return (
        <div className="flex items-center gap-2 mt-6">

            {/* Previous */}
            {page > 1 ? (
                <Link to={getPageUrl(page - 1)}>
                    <button className="px-3 py-2 border rounded">
                        Previous
                    </button>
                </Link>
            ) : (
                <button
                    disabled
                    className="px-3 py-2 border rounded opacity-50 cursor-not-allowed"
                >
                    Previous
                </button>
            )}

            {/* Page Numbers */}
            {pages.map((item, index) => {

                if (item === "...") {
                    return (
                        <span key={`dots-${index}`} className="px-2">
                            ...
                        </span>
                    );
                }

                return (
                    <Link
                        key={item}
                        to={getPageUrl(item)}
                    >
                        <button
                            className={`px-3 py-2 border rounded ${
                                page === item
                                    ? "bg-blue-600 text-white"
                                    : "bg-white text-black"
                            }`}
                        >
                            {item}
                        </button>
                    </Link>
                );
            })}

            {/* Next */}
            {page < total_pages ? (
                <Link to={getPageUrl(page + 1)}>
                    <button className="px-3 py-2 border rounded">
                        Next
                    </button>
                </Link>
            ) : (
                <button
                    disabled
                    className="px-3 py-2 border rounded opacity-50 cursor-not-allowed"
                >
                    Next
                </button>
            )}

        </div>
    );
};

export default Pagination;
