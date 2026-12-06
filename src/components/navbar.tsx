import { Navbar, NavbarBrand } from "flowbite-react";
import { DarkThemeToggle } from "flowbite-react";

export function MyNavbar() {
  return (
    <Navbar fluid rounded>
      <NavbarBrand href="https://jolly-glacier-02429211e.5.azurestaticapps.net/">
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
