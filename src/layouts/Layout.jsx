import { Outlet } from "react-router-dom";
import Header from "../components/ui/Header";
import Footer from "../components/ui/Footer";

export default function Layout() {
  return (
    <>
      <Header />
      <main className="flex flex-grow flex-col items-center">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
