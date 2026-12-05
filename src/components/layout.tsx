import { Outlet } from "react-router";
import { MyNavbar } from "./navbar";
import { MyFooter } from "./footer";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header>
        <MyNavbar />
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer>
        <MyFooter />
      </footer>
    </div>
  );
}
