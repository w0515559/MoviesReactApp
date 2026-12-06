import { Outlet } from "react-router";
import { MyNavbar } from "./navbar";
import { MyFooter } from "./footer";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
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
