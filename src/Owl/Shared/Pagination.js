 import "./Pagination.css";

const Pagination = ({

    currentPage,

    totalPages,

    totalRecords,

    pageSize,

    onPageChange

}) => {

    const startRecord =

        totalRecords === 0
            ? 0
            : (currentPage - 1) * pageSize + 1;

    const endRecord = Math.min(

        currentPage * pageSize,
        totalRecords

    );

    const pages = [];

    for (

        let i = 1;

        i <= totalPages;

        i++

    ) {

        pages.push(i);

    }

    return (

        <div className="pagination-wrapper">

            <div className="pagination-info">

                Showing

                <strong> {startRecord} </strong>

                to

                <strong> {endRecord} </strong>

                of

                <strong> {totalRecords} </strong>

                entries

            </div>

            <ul className="pagination pagination-sm mb-0">

                <li
                    className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                >

                    <button
                        className="page-link"
                        onClick={() => onPageChange(currentPage - 1)}
                    >

                        Previous

                    </button>

                </li>

                                {

                    pages.map((page) => (

                        <li
                            key={page}
                            className={`page-item ${currentPage === page ? "active" : ""}`}
                        >

                            <button
                                className="page-link"
                                onClick={() => onPageChange(page)}
                            >

                                {page}

                            </button>

                        </li>

                    ))

                }

                <li
                    className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
                >

                    <button
                        className="page-link"
                        onClick={() => onPageChange(currentPage + 1)}
                    >

                        Next

                    </button>

                </li>

            </ul>

        </div>

    );

};

export default Pagination;