import "./Dashboard.css";
import DashboardCharts from './DashboardCharts'

const Dashboard = () => {
    return (
        <div className="dashboard container-fluid">

            {/* Page Header */}
            <div className="dashboard-header mb-4">
                <h2 className="fw-bold">Dashboard</h2>
                <p className="text-muted mb-0">
                    Welcome to BeyondTheBarcode Enterprise ERP
                </p>
            </div>

            {/* Dashboard Cards */}
            <div className="row g-4 mb-4">

                <div className="col-xl-3 col-lg-6 col-md-6">
                    <div className="dashboard-card">
                        <h6>Total Products</h6>
                        <h2>1,248</h2>
                        <span>+12% This Month</span>
                    </div>
                </div>

                <div className="col-xl-3 col-lg-6 col-md-6">
                    <div className="dashboard-card">
                        <h6>Production Orders</h6>
                        <h2>356</h2>
                        <span>18 Running</span>
                    </div>
                </div>

                <div className="col-xl-3 col-lg-6 col-md-6">
                    <div className="dashboard-card">
                        <h6>Warehouse Stock</h6>
                        <h2>4,965</h2>
                        <span>Healthy</span>
                    </div>
                </div>

                <div className="col-xl-3 col-lg-6 col-md-6">
                    <div className="dashboard-card">
                        <h6>Total Customers</h6>
                        <h2>682</h2>
                        <span>+8 New</span>
                    </div>
                </div>

            </div>

            {/* Charts */}
            {/* <div className="row g-4 mb-4">

                <div className="col-lg-8">
                    <div className="dashboard-panel">
                        <h5>Production Overview</h5>

                        <div className="chart-placeholder">
                            Chart Coming Soon
                        </div>

                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="dashboard-panel">
                        <h5>Inventory Status</h5>

                        <div className="chart-placeholder">
                            Chart Coming Soon
                        </div>

                    </div>
                </div>

            </div> */}
            <DashboardCharts />

            {/* Recent Orders */}
            <div className="dashboard-panel">

                <h5 className="mb-3">
                    Recent Production Orders
                </h5>

                <div className="table-responsive">

                    <table className="table table-hover align-middle">

                        <thead className="table-light">
                            <tr>
                                <th>Order No</th>
                                <th>Product</th>
                                <th>Status</th>
                                <th>Quantity</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>PO-1001</td>
                                <td>Gold Flake Kings</td>
                                <td>
                                    <span className="badge bg-success">
                                        Running
                                    </span>
                                </td>
                                <td>5000</td>
                            </tr>

                            <tr>
                                <td>PO-1002</td>
                                <td>Classic Mild</td>
                                <td>
                                    <span className="badge bg-primary">
                                        Completed
                                    </span>
                                </td>
                                <td>3500</td>
                            </tr>

                            <tr>
                                <td>PO-1003</td>
                                <td>Navy Cut</td>
                                <td>
                                    <span className="badge bg-warning text-dark">
                                        Pending
                                    </span>
                                </td>
                                <td>2500</td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
};

export default Dashboard;