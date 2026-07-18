import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import SearchBox from "../../Shared/SearchBox";
import Toolbar from "../../Shared/Toolbar";
import DataTable from "../../Shared/DataTable";
import Pagination from "../../Shared/Pagination";
import Loader from "../../Shared/Loader";


import SupplierList from "./SupplierList";

import SupplierService from "./SupplierService";

import "./Supplier.css";

const SupplierPage = () => {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [suppliers, setSuppliers] = useState([]);

    const [filteredSuppliers, setFilteredSuppliers] = useState([]);

    const [selectedRows, setSelectedRows] = useState([]);

    const [search, setSearch] = useState("");

    const [supplierType, setSupplierType] = useState("");

    const [status, setStatus] = useState("");

    const [fromDate, setFromDate] = useState("");

    const [toDate, setToDate] = useState("");

    const [currentPage, setCurrentPage] = useState(1);

    const pageSize = 10;

    const supplierTypes = [

        {
            value: "Tobacco Leaf Supplier",
            label: "Tobacco Leaf Supplier"
        },

        {
            value: "Packaging Material Supplier",
            label: "Packaging Material Supplier"
        },

        {
            value: "Filter Component Supplier",
            label: "Filter Component Supplier"
        },

        {
            value: "Adhesive Supplier",
            label: "Adhesive Supplier"
        }

    ];

    const statusOptions = [

        {
            value: "Active",
            label: "Active"
        },

        {
            value: "Inactive",
            label: "Inactive"
        }

    ];

    const supplierExportColumns = [
        { header: "Code", field: "supplierCode" },
        { header: "Name", field: "supplierName" },
        { header: "Type", field: "supplierType" },
        { header: "Phone", field: "phone" },
        { header: "City", field: "city" },
        { header: "State", field: "state" },
        { header: "Active", field: "isActive" }
    ];

    useEffect(() => {

        loadSuppliers();

    }, []);

    useEffect(() => {

        filterSuppliers();

    }, [

        suppliers,

        search,

        supplierType,

        status,

        fromDate,

        toDate

    ]);

    const loadSuppliers = async () => {

        try {

            setLoading(true);

            const response = await SupplierService.getAll();

            setSuppliers(response.data);

            setFilteredSuppliers(response.data);

        }
        catch (error) {

            console.error(error);

        }
        finally {

            setLoading(false);

        }

    };

    // if (loading)

    //     return <Loader />;
    const filterSuppliers = () => {

        let result = [...suppliers];

        if (search.trim() !== "") {

            const keyword = search.toLowerCase();

            result = result.filter((item) =>

                item.supplierCode?.toLowerCase().includes(keyword) ||

                item.supplierName?.toLowerCase().includes(keyword) ||

                item.gstNumber?.toLowerCase().includes(keyword) ||

                item.panNumber?.toLowerCase().includes(keyword)

            );

        }

        if (supplierType !== "") {

            result = result.filter(

                x => x.supplierType === supplierType

            );

        }

        if (status !== "") {

            result = result.filter(

                x => x.status === status

            );

        }

        if (fromDate !== "") {

            result = result.filter(

                x => new Date(x.createdDate) >= new Date(fromDate)

            );

        }

        if (toDate !== "") {

            result = result.filter(

                x => new Date(x.createdDate) <= new Date(toDate)

            );

        }

        setFilteredSuppliers(result);

        setCurrentPage(1);

    };

    const handleSearch = () => {

        filterSuppliers();

    };

    const handleClear = () => {

        setSearch("");

        setSupplierType("");

        setStatus("");

        setFromDate("");

        setToDate("");

        setCurrentPage(1);

    };

    const handleRefresh = () => {

        loadSuppliers();

    };

    const handleAdd = () => {

        navigate("/suppliers/create");

    };

    const handleEdit = (row) => {

        navigate(`/suppliers/edit/${row.supplierId}`);

    };

    // const handleDelete = (row) => {

    //     console.log(row);

    // };
    const handleDelete = async (row) => {

        const confirmDelete = window.confirm(
            `Are you sure you want to delete Supplier '${row.supplierName}'?`
        );

        if (!confirmDelete)
            return;

        try {

            await SupplierService.delete(row.supplierId);

            alert("Supplier deleted successfully.");

            loadSuppliers();

            setSelectedRows([]);

        }
        catch (error) {

            console.error(error);

            alert("Unable to delete supplier.");

        }

    };

    const handleDeleteSelected = async () => {

        if (selectedRows.length === 0) {

            alert("Please select at least one supplier.");

            return;
        }

        const confirmDelete = window.confirm(
            `Delete ${selectedRows.length} selected supplier(s)?`
        );

        if (!confirmDelete)
            return;

        try {

            await SupplierService.deleteMultiple(selectedRows);

            alert("Selected suppliers deleted successfully.");

            loadSuppliers();

            setSelectedRows([]);

        }
        catch (error) {

            console.error(error);

            alert("Unable to delete selected suppliers.");

        }

    };


    const handleSelect = (id) => {

        if (selectedRows.includes(id)) {

            setSelectedRows(

                selectedRows.filter(x => x !== id)

            );

        }
        else {

            setSelectedRows(

                [...selectedRows, id]

            );

        }

    };

    const handleSelectAll = (e) => {

        if (e.target.checked) {

            setSelectedRows(

                filteredSuppliers.map(x => x.supplierId)

            );

        }
        else {

            setSelectedRows([]);

        }

    };

    const totalPages = Math.ceil(

        filteredSuppliers.length / pageSize

    );

    const pagedData = useMemo(() => {

        const start = (currentPage - 1) * pageSize;

        return filteredSuppliers.slice(

            start,

            start + pageSize

        );

    }, [

        filteredSuppliers,

        currentPage

    ]);

    const handlePageChange = (page) => {

        if (

            page < 1 ||

            page > totalPages

        ) return;

        setCurrentPage(page);

    };

    const handleSort = (field) => {

        const sorted = [...filteredSuppliers].sort((a, b) =>

            String(a[field] ?? "").localeCompare(

                String(b[field] ?? "")

            )

        );

        setFilteredSuppliers(sorted);

    };

    const columns = [
        {
            header: "Supplier Code",
            field: "supplierCode",
            sortable: true,
            render: (row) => (
                <a
                    href="/#"
                    className="text-decoration-none fw-semibold"
                >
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

                <span
                    className={
                        row.isActive
                            ? "badge bg-success"
                            : "badge bg-danger"
                    }
                >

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

    if (loading)

        return <Loader />;

    return (

        <>

            {/* Page Header */}
            <div className="d-flex justify-content-between align-items-start mb-4">

                <div>
                    <h4 className="fw-semibold mb-1">Supplier List</h4>

                    <p className="text-muted small mb-0">
                        Manage and view all suppliers
                    </p>
                </div>

                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb mb-0">
                        <li className="breadcrumb-item">
                            Home
                        </li>

                        <li className="breadcrumb-item">
                            Suppliers
                        </li>

                        <li
                            className="breadcrumb-item active"
                            aria-current="page"
                        >
                            Supplier List
                        </li>
                    </ol>
                </nav>

            </div>



            <SearchBox

                search={search}
                setSearch={setSearch}

                showType={true}
                typeValue={supplierType}
                setTypeValue={setSupplierType}
                typeOptions={supplierTypes}

                showStatus={true}
                statusValue={status}
                setStatusValue={setStatus}

                showDateRange={true}
                fromDate={fromDate}
                setFromDate={setFromDate}
                toDate={toDate}
                setToDate={setToDate}

                onSearch={handleSearch}
                onClear={handleClear}

                placeholder="Search Supplier..."

            />

            {/* <Toolbar

                onAdd={handleAdd}
                onDelete={() => console.log(selectedRows)}
                onRefresh={handleRefresh}

            /> */}

            {/* <Toolbar

                data={filteredSuppliers}
                fileName="Suppliers"

                onAdd={handleAdd}
                onDelete={() => console.log(selectedRows)}
                onRefresh={handleRefresh}

            /> */}

            <Toolbar

                data={filteredSuppliers}
                columns={supplierExportColumns}
                fileName="Suppliers"

                onAdd={handleAdd}
                // onDelete={() => console.log(selectedRows)}
                onDelete={handleDeleteSelected}
                onRefresh={handleRefresh}

            />

            {/* <div className="d-flex justify-content-between align-items-center my-3">

                <div>

                    <strong>

                        Total Records :

                    </strong>

                    {" "}

                    {filteredSuppliers.length}

                </div>

                <div>

                    <strong>

                        Selected :

                    </strong>

                    {" "}

                    {selectedRows.length}

                </div>

            </div> */}
            <div className="d-flex justify-content-end align-items-center mb-3 small">

                <span className="text-secondary fw-medium">
                    Total Records: {filteredSuppliers.length}
                </span>

                <span className="mx-2 text-muted">|</span>

                <span className="text-secondary fw-medium">
                    Selected: {selectedRows.length}
                </span>

            </div>
            <DataTable

                keyField="supplierId"

                columns={columns}

                data={pagedData}

                selectedRows={selectedRows}

                onSelect={handleSelect}

                onSelectAll={handleSelectAll}

                onSort={handleSort}

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <Pagination

                currentPage={currentPage}

                totalPages={totalPages}

                totalRecords={filteredSuppliers.length}

                pageSize={pageSize}

                onPageChange={handlePageChange}

            />

        </>

    );

};

export default SupplierPage;