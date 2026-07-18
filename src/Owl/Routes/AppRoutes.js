 import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../Layout/MainLayout";
import Dashboard from "../Dashboard/Dashboard";

// Supplier
import SupplierPage from "../Components/Supplier/SupplierPage";
import SupplierForm from "../Components/Supplier/SupplierForm";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<MainLayout />}>

                    <Route index element={<Dashboard />} />

                    <Route
                        path="suppliers"
                        element={<SupplierPage />}
                    />

                    <Route
                        path="suppliers/create"
                        element={<SupplierForm />}
                    />

                    <Route
                        path="suppliers/edit/:id"
                        element={<SupplierForm isEdit={true} />}
                    />

                </Route>

            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;