import axios from "axios";

// Supplier API Service
const API_URL = "https://localhost:7038/api/Supplier";

const SupplierService = {

    getAll: () => axios.get(API_URL),

    getById: (id) => axios.get(`${API_URL}/${id}`),

    getByCode: (code) => axios.get(`${API_URL}/code/${code}`),

    create: (supplier) => axios.post(API_URL, supplier),

    update: (supplier) => axios.put(API_URL, supplier),

    delete: (id) => axios.delete(`${API_URL}/${id}`),

    deleteMultiple: (ids) =>
    axios.post(`${API_URL}/delete-multiple`, { ids }),

    search: (keyword) => axios.get(`${API_URL}/search?keyword=${keyword}`),

    getApproved: () => axios.get(`${API_URL}/approved`),

    getByType: (type) => axios.get(`${API_URL}/type/${type}`),

    getActive: () => axios.get(`${API_URL}/active`),

    getInactive: () => axios.get(`${API_URL}/inactive`),

    getByDateRange: (fromDate, toDate) =>
        axios.get(`${API_URL}/daterange?fromDate=${fromDate}&toDate=${toDate}`),

    supplierCodeExists: (supplierCode) =>
        axios.get(`${API_URL}/exists/code/${supplierCode}`),

    gstNumberExists: (gstNumber) =>
        axios.get(`${API_URL}/exists/gst/${gstNumber}`),

    panNumberExists: (panNumber) =>
        axios.get(`${API_URL}/exists/pan/${panNumber}`)

};

export default SupplierService;