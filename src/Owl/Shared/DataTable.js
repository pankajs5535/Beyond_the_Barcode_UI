import {
    FaSort,
    FaEdit,
    FaTrash
} from "react-icons/fa";

import "./DataTable.css";

const DataTable = ({

    keyField,

    columns = [],

    data = [],

    selectedRows = [],

    selectable = true,

    showActions = true,

    sortable = true,

    onSelect,

    onSelectAll,

    onSort,

    onEdit,

    onDelete

}) => {

    const isChecked = (id) => {

        return selectedRows.includes(id);

    };

    // const allSelected =

    //     data.length > 0 &&
    //     selectedRows.length === data.length;

    const allSelected =
    data.length > 0 &&
    data.every(row => selectedRows.includes(row[keyField]));    

    return (

        <div className="table-card">

            <div className="table-responsive">

                <table className="table table-hover align-middle mb-0">

                    <thead>

                        <tr>

                            {

                                selectable && (

                                    <th className="text-center table-checkbox">

                                        <input
                                            type="checkbox"
                                            checked={allSelected}
                                            onChange={onSelectAll}
                                        />

                                    </th>

                                )

                            }

                            {

                                columns.map((column) => (

                                    <th
                                        key={column.field}
                                        className={column.className || ""}
                                    >

                                        <div className="d-flex align-items-center">

                                            <span>

                                                {column.header}

                                            </span>

                                            {

                                                sortable &&
                                                column.sortable && (

                                                    <FaSort
                                                        className="ms-2 table-sort"
                                                        onClick={() => onSort(column.field)}
                                                    />

                                                )

                                            }

                                        </div>

                                    </th>

                                ))

                            }

                            {

                                showActions && (

                                    <th className="text-center">

                                        Action

                                    </th>

                                )

                            }

                        </tr>

                    </thead>

                    <tbody>


                        {

                            data.length > 0 ? (

                                data.map((row, index) => (

                                    <tr key={row[keyField]}>

                                        {

                                            selectable && (

                                                <td className="text-center">

                                                    <input
                                                        type="checkbox"
                                                        checked={isChecked(row[keyField])}
                                                        onChange={() => onSelect(row[keyField])}
                                                    />

                                                </td>

                                            )

                                        }

                                        {

                                            columns.map((column) => (

                                                <td
                                                    key={column.field}
                                                    className={column.className || ""}
                                                >

                                                    {

                                                        column.render

                                                            ? column.render(row, index)

                                                            : row[column.field]

                                                    }

                                                </td>

                                            ))

                                        }

                                        {

                                            showActions && (

                                                <td className="text-center">

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-warning me-2"
                                                        title="Edit"
                                                        onClick={() => onEdit(row)}
                                                    >

                                                        <FaEdit />

                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-danger"
                                                        title="Delete"
                                                        onClick={() => onDelete(row)}
                                                    >

                                                        <FaTrash />

                                                    </button>

                                                </td>

                                            )

                                        }

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td
                                        colSpan={
                                            columns.length +
                                            (selectable ? 1 : 0) +
                                            (showActions ? 1 : 0)
                                        }
                                        className="text-center py-5 text-muted"
                                    >

                                        No records found.

                                    </td>

                                </tr>

                            )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

};

export default DataTable;