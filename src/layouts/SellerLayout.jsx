import { Outlet } from "react-router-dom";
import Navbar from "../components/seller/Navbar";
import SideBar from "../components/seller/Sidebar";
import Footer from "../components/seller/Footer";

export default function ShopLayout() {
  return (
    <>
      <Navbar />
      <div className="flex w-full">
        <SideBar />
        <Outlet />
      </div>
      <Footer />
    </>
  );
}