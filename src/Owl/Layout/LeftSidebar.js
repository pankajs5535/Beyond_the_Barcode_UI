import { useState } from "react";
import "./LeftSidebar.css";
import Logo from "../Assets/images/logo.png";

// Routinng
import { NavLink } from "react-router-dom";

import {
    FaHome,
    FaDatabase,
    FaIndustry,
    FaWarehouse,
    FaTruck,
    FaShoppingCart,
    FaCertificate,
    FaChartBar,
    FaCog,
    FaChevronRight,
    FaChevronDown
} from "react-icons/fa";

const LeftSidebar = () => {

    const [openMenu, setOpenMenu] = useState("home");

    const toggleMenu = (menu) => {
        setOpenMenu(openMenu === menu ? "" : menu);
    };

    const menuData = [

        {
            id: "home",
            title: "Home",
            icon: <FaHome />,
            // children: [
            //     "Dashboard"
            // ]

            children: [
                { name: "Dashboard", path: "/" }
            ]
        },

        {
            id: "master",
            title: "Master Data",
            icon: <FaDatabase />,
            children: [
                { name: "Suppliers", path: "/suppliers" },
                { name: "Raw Materials", path: "/raw-materials" },
                { name: "Products", path: "/products" },
                { name: "Bill Of Materials", path: "/bill-of-materials" },
                { name: "Machines", path: "/machines" },
                { name: "Customers", path: "/customers" }
            ]
        },

        {
            id: "production",
            title: "Manufacturing",
            icon: <FaIndustry />,
            children: [
                { name: "Production Orders", path: "/production-orders" },
                { name: "Batch Tracking", path: "/batch-tracking" },
                { name: "Quality Control", path: "/quality-control" }
            ]
        },

        {
            id: "warehouse",
            title: "Warehouse",
            icon: <FaWarehouse />,
            children: [
                { name: "Warehouse Inventory", path: "/warehouse-inventory" },
                { name: "Warehouse Bins", path: "/warehouse-bins" }
            ]
        },
        {
            id: "dispatch",
            title: "Dispatch & Logistics",
            icon: <FaTruck />,
            children: [
                { name: "Picking & Packing Lists", path: "/picking-packing" },
                { name: "Shipment Logs", path: "/shipment-logs" }
            ]
        },
        {
            id: "sales",
            title: "Sales",
            icon: <FaShoppingCart />,
            children: [
                { name: "Sales Orders", path: "/sales-orders" }
            ]
        },

        {
            id: "compliance",
            title: "Compliance",
            icon: <FaCertificate />,
            children: [
                { name: "Excise Stamps", path: "/excise-stamps" }
            ]
        },
        {
            id: "reports",
            title: "Reports",
            icon: <FaChartBar />,
            children: [
                { name: "Reports", path: "/reports" }
            ]
        },
        {
            id: "admin",
            title: "Administration",
            icon: <FaCog />,
            children: [
                { name: "Administration", path: "/administration" }
            ]
        }
    ];

    return (

        <aside className="sidebar">

            <div className="sidebar-top">

                <img src={Logo} alt="Logo" />

                <div>

                    <h3>BeyondTheBarcode</h3>

                    <span>Enterprise ERP</span>

                </div>

            </div>

            <div className="menu-title">
                MAIN NAVIGATION
            </div>

            <ul className="sidebar-menu">

                {menuData.map((menu) => (

                    <div key={menu.id}>

                        <li
                            onClick={() => toggleMenu(menu.id)}
                        >

                            <div className="menu-left">

                                {menu.icon}

                                <span>{menu.title}</span>

                            </div>

                            {
                                menu.children.length > 0 && (

                                    openMenu === menu.id
                                        ? <FaChevronDown className="arrow" />
                                        : <FaChevronRight className="arrow" />

                                )
                            }

                        </li>
                        {

                            menu.children.length > 0 &&
                            openMenu === menu.id && (

                                <ul className="submenu">

                                    {

                                        menu.children.map((child, index) => (

                                            <li
                                                key={index}
                                                className="submenu-item"
                                            >

                                                <NavLink
                                                    to={child.path}
                                                    className={({ isActive }) =>
                                                        isActive ? "submenu-link active" : "submenu-link"
                                                    }
                                                >
                                                    {child.name}
                                                </NavLink>

                                            </li>

                                        ))

                                    }

                                </ul>

                            )

                        }

                    </div>

                ))}

            </ul>

        </aside>

    );

};

export default LeftSidebar;







