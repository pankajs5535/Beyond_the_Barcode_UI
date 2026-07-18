import "./Header.css";
import {
    FaBars,
    FaBell,
    FaEnvelope,
    FaExpand,
    FaCog
} from "react-icons/fa";

const Header = () => {
    return (
        <header className="header">

            <button className="menu-btn">
                <FaBars />
            </button>

            <div className="header-search">
                <input
                    type="text"
                    className="header-input"
                    placeholder="Search..."
                />
            </div>

            <div className="header-right">


                <div className="icon-box">
                    <FaBell size={15} />
                    <span className="notify-badge bg-danger">5</span>
                </div>

                <div className="icon-box">
                    <FaEnvelope size={15} />
                    <span className="notify-badge bg-primary">3</span>
                </div>

                <div className="icon-box">
                    <FaExpand size={15} />
                </div>

                <div className="icon-box">
                    <FaCog size={15} />
                </div>
                <div className="profile">

                    <img
                        src="https://i.pravatar.cc/40"
                        alt="Profile"
                    />

                    <div className="profile-info">
                        <h6>Pankaj S.</h6>
                        <span>Admin</span>
                    </div>

                </div>

            </div>

        </header>
    );
};

export default Header;