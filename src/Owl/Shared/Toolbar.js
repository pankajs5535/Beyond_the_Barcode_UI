import {
    FaPlus,
    FaTrash,
    FaSyncAlt,
    FaCopy,
    FaFileCsv,
    FaFileExcel,
    FaFilePdf,
    FaPrint
} from "react-icons/fa";

import "./Toolbar.css";


// Reusable Export Service
// Handles Copy, CSV, Excel, PDF and Print
// Used across all ERP modules (Supplier, Product, Customer, etc.)
import ExportService from "./ExportService";

const Toolbar = ({

    // data = [],
    // fileName = "Export",

    data = [],
    columns = [],
    fileName = "Export",

    showAdd = true,
    showDelete = true,
    showRefresh = true,

    showCopy = true,
    showCsv = true,
    showExcel = true,
    showPdf = true,
    showPrint = true,

    addText = "Add",

    onAdd,
    onDelete,
    onRefresh


}) => {

    return (

        <div className="toolbar-card">

            <div className="toolbar-left">
                {

                    showAdd && (

                        <button
                            className="btn btn-primary"
                            onClick={onAdd}
                        >

                            <FaPlus className="me-2" />

                            {addText}

                        </button>

                    )

                }

                {

                    showDelete && (

                        <button
                            className="btn btn-danger"
                            onClick={onDelete}
                        >

                            <FaTrash className="me-2" />

                            Delete Selected

                        </button>

                    )

                }

                {

                    showRefresh && (

                        <button
                            className="btn btn-secondary"
                            onClick={onRefresh}
                        >

                            <FaSyncAlt className="me-2" />

                            Refresh

                        </button>

                    )

                }

            </div>

            <div className="toolbar-right">

                {

                    showCopy && (

                        <button
                            className="btn btn-outline-dark"
                            // onClick={onCopy}
                            // onClick={() => ExportService.copy(data)}
                            onClick={() => ExportService.copy(data, columns)}
                        >

                            <FaCopy className="me-2" />

                            Copy

                        </button>

                    )

                }

                {

                    showCsv && (

                        <button
                            className="btn btn-outline-success"
                            // onClick={onCsv}
                            // onClick={() => ExportService.exportCSV(data, fileName)}
                            onClick={() => ExportService.exportCSV(data, columns, fileName)}
                        >

                            <FaFileCsv className="me-2" />

                            CSV

                        </button>

                    )

                }

                {

                    showExcel && (

                        <button
                            className="btn btn-outline-success"
                            // onClick={onExcel}
                            // onClick={() => ExportService.exportExcel(data, fileName)}
                            onClick={() => ExportService.exportExcel(data, columns, fileName)}

                        >

                            <FaFileExcel className="me-2" />

                            Excel

                        </button>

                    )

                }

                {

                    showPdf && (

                        <button
                            className="btn btn-outline-danger"
                            // onClick={onPdf}
                            // onClick={() => ExportService.exportPDF(data, fileName)}
                            onClick={() => ExportService.exportPDF(data, columns, fileName)}
                        >

                            <FaFilePdf className="me-2" />

                            PDF

                        </button>

                    )

                }

                {

                    showPrint && (

                        <button
                            className="btn btn-outline-primary"
                            // onClick={onPrint}
                            // onClick={() => ExportService.print(data)}
                            // onClick={() => ExportService.print(data, columns)}
                            onClick={() => ExportService.print(data, columns, fileName)}
                        >

                            <FaPrint className="me-2" />

                            Print

                        </button>

                    )

                }

            </div>

        </div>

    );

};

export default Toolbar;