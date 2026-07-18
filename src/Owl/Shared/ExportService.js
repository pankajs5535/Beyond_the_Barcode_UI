import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const prepareData = (data, columns) => {

    if (!data || data.length === 0)
        return [];

    if (!columns || columns.length === 0)
        return data;

    return data.map(item => {

        const row = {};

        columns.forEach(col => {

            row[col.header] = item[col.field];

        });

        return row;

    });

};

const ExportService = {

    copy(data, columns) {

        if (!data || data.length === 0) return;

        const exportData = prepareData(data, columns);

        const headers = Object.keys(exportData[0]).join("\t");

        const rows = exportData.map(row =>
            Object.values(row)
                .map(value => value ?? "")
                .join("\t")
        );

        navigator.clipboard.writeText(
            [headers, ...rows].join("\n")
        );

        alert("Copied successfully.");

    },

    exportCSV(data, columns, fileName = "Export") {

        if (!data || data.length === 0) return;

        const exportData = prepareData(data, columns);

        const worksheet = XLSX.utils.json_to_sheet(exportData);

        const csv = XLSX.utils.sheet_to_csv(worksheet);

        const blob = new Blob(
            [csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const link = document.createElement("a");

        link.href = URL.createObjectURL(blob);

        link.download = `${fileName}.csv`;

        link.click();

    },

    exportExcel(data, columns, fileName = "Export") {

        if (!data || data.length === 0) return;

        const exportData = prepareData(data, columns);

        const worksheet = XLSX.utils.json_to_sheet(exportData);

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Sheet1"
        );

        XLSX.writeFile(
            workbook,
            `${fileName}.xlsx`
        );

    },

    exportPDF(data, columns, fileName = "Export") {

        if (!data || data.length === 0) return;

        const exportData = prepareData(data, columns);

        const doc = new jsPDF({
            orientation: "landscape"
        });

        autoTable(doc, {

            head: [Object.keys(exportData[0])],

            body: exportData.map(row => Object.values(row)),

            styles: {
                fontSize: 8
            }

        });

        doc.save(`${fileName}.pdf`);

    },

    // print(data, columns) {
    print(data, columns, fileName = "Export") {

        if (!data || data.length === 0) return;

        const exportData = prepareData(data, columns);

        const html = `
            <html>
            <head>
                <title>${fileName}</title>
            </head>
            <body>
                <table border="1" cellspacing="0" cellpadding="5">
                    <thead>
                        <tr>
                            ${Object.keys(exportData[0])
                .map(h => `<th>${h}</th>`)
                .join("")}
                        </tr>
                    </thead>
                    <tbody>
                        ${exportData.map(row => `
                            <tr>
                                ${Object.values(row)
                        .map(value => `<td>${value ?? ""}</td>`)
                        .join("")}
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </body>
            </html>
        `;

        const printWindow = window.open("", "_blank");

        printWindow.document.write(html);

        printWindow.document.close();

        printWindow.focus();

        printWindow.print();

    }

};

export default ExportService;