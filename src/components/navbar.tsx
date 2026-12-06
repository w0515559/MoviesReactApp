import { Navbar, NavbarBrand } from "flowbite-react";
import { DarkThemeToggle } from "flowbite-react";

export function MyNavbar() {
  return (
    <Navbar fluid rounded>
      <NavbarBrand href="http://localhost:5173/">
        <img
          src="/321Logo.png"
          className="mr-3 h-6 sm:h-9"
          alt="321Movies Logo"
        />
      </NavbarBrand>
      <DarkThemeToggle />
    </Navbar>
  );
}
