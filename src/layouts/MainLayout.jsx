import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  const location = useLocation();

  const hideFooter = location.pathname === '/cart';

  return (
    <>
      <Navbar />

      <div>
        <Outlet />
      </div>

      {!hideFooter && <Footer />}
    </>
  );
}