import "./Footer.css";

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-left">
                © {currentYear} BeyondTheBarcode ERP
            </div>

            <div className="footer-right">
                Version 1.0.0
            </div>
        </footer>
    );
};

export default Footer;