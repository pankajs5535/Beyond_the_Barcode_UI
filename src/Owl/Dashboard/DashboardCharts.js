import React from "react";
import Chart from "react-apexcharts";

const DashboardCharts = () => {

    const productionChart = {
        series: [
            {
                name: "Production",
                data: [120, 150, 180, 170, 210, 250, 280]
            }
        ],

        options: {
            chart: {
                toolbar: {
                    show: false
                },
                zoom: {
                    enabled: false
                }
            },

            stroke: {
                curve: "smooth",
                width: 3
            },

            colors: ["#0f766e"],

            xaxis: {
                categories: [
                    "Mon",
                    "Tue",
                    "Wed",
                    "Thu",
                    "Fri",
                    "Sat",
                    "Sun"
                ]
            },

            dataLabels: {
                enabled: false
            },

            grid: {
                borderColor: "#ececec"
            }
        }
    };

    const inventoryChart = {

        series: [65, 20, 15],

        options: {

            labels: [
                "Available",
                "Reserved",
                "Damaged"
            ],

            colors: [
                "#198754",
                "#ffc107",
                "#dc3545"
            ],

            legend: {
                position: "bottom"
            },

            dataLabels: {
                enabled: true
            }
        }
    };

    return (

        <div className="row g-4 mb-4">

            <div className="col-lg-8">

                <div className="dashboard-panel">

                    <h5>Production Overview</h5>

                    <Chart
                        options={productionChart.options}
                        series={productionChart.series}
                        type="line"
                        height={150}
                    />

                </div>

            </div>

            <div className="col-lg-4">

                <div className="dashboard-panel">

                    <h5>Inventory Status</h5>

                    <Chart
                        options={inventoryChart.options}
                        series={inventoryChart.series}
                        type="donut"
                        height={150}
                    />

                </div>

            </div>

        </div>

    );
};

export default DashboardCharts;