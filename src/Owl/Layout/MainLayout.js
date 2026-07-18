import Header from "./Header";
import LeftSidebar from "./LeftSidebar";
import Content from "./Content";
import Footer from "./Footer";

const MainLayout = () => {
    return (
        <>
            <Header />
            <LeftSidebar />
            <Content />
            <Footer />
        </>
    );
};

export default MainLayout;