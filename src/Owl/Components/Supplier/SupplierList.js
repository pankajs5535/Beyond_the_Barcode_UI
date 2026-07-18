 import DataTable from "../../Shared/DataTable";

const SupplierList = ({
    data,
    selectedRows,
    onSelect,
    onSelectAll,
    onSort,
    onEdit,
    onDelete
}) => {

    const columns = [

        {
            header: "Supplier Code",
            field: "supplierCode",
            sortable: true,
            render: (row) => (
                <a href="/#" className="text-decoration-none fw-semibold">
                    {row.supplierCode}
                </a>
            )
        },

        {
            header: "Supplier Name",
            field: "supplierName",
            sortable: true
        },

        {
            header: "Type",
            field: "supplierType",
            sortable: true
        },

        {
            header: "GST No.",
            field: "gstNumber"
        },

        {
            header: "PAN No.",
            field: "panNumber"
        },

        {
            header: "Phone",
            field: "phone"
        },

        {
            header: "Status",
            field: "isActive",
            render: (row) => (
                <span className={row.isActive ? "badge bg-success" : "badge bg-danger"}>
                    {row.isActive ? "Active" : "Inactive"}
                </span>
            )
        },

        {
            header: "Created Date",
            field: "createdDate",
            sortable: true,
            render: (row) =>
                new Date(row.createdDate).toLocaleDateString()
        }

    ];

    return (
        <DataTable
            keyField="supplierId"
            columns={columns}
            data={data}
            selectedRows={selectedRows}
            onSelect={onSelect}
            onSelectAll={onSelectAll}
            onSort={onSort}
            onEdit={onEdit}
            onDelete={onDelete}
        />
    );
};

export default SupplierList;