import logo from "../assets/logoLibro.png";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { navItems } from "../constants";

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const handleNavigation = (path: string) => {
    setMobileDrawerOpen(false);

    setTimeout(() => {
      const id = path.replace("#", "").replace("/", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${id}`);
      }
    }, 10);
  };

  return (
    <nav className="sticky top-0 w-full left-0 z-130 py-3 backdrop-blur-lg border-b border-neutral-400 bg-[#fbfbfb]">
      <div className="grid mx-5 relative text-sm">
        <div className="lg:grid grid-cols-[1fr_2fr_1fr] flex justify-between items-center">
          <div className="flex items-center shrink-0">
            <img className="h-10 w-15 mr-2" src={logo} alt="logo" />
            <span className="text-xl tracking-tight text-nowrap">The Monthly Book</span>
          </div>

          {/* gap-2 xl:gap-6 rounded-full py-3 mx-auto px-6 xl:px-10  */}
          <ul className="hidden items-center justify-center lg:flex ml-14 space-x-12 shrink-0">
            {navItems.map((item, index) => (
              <li key={index}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
          {/* flex items-center gap-3 shrink-0 justify-end */}
          <div className="hidden lg:flex justify-end space-x-4 items-center ml-4">
            <a
              href="#"
              className="py-2 px-3 whitespace-nowrap text-neutral-500 border border-neutral-400 rounded-md"
            >
              Mi Cuenta
            </a>
            <a
              href="#"
              className="bg-linear-to-r text-white font-semibold from-[#d52a80] to-[#ffbd46] py-2 px-3 rounded-md"
            >
              Entrar
            </a>
          </div>

          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar}>
              {mobileDrawerOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileDrawerOpen && (
          <>
            <div
              className="fixed inset-0 w-screen h-screen z-1 lg:hidden"
              onClick={() => setMobileDrawerOpen(false)}
            ></div>

            <div style={{ scrollbarWidth: 'thin', scrollbarColor: '#f97316 #e5e5e5' }} className="max-h-[50vh] overflow-y-scroll h-auto fixed top-16 left-0 z-120 w-full bg-[#fafafa] p-5 flex flex-col items-center lg:hidden border-b border-neutral-500 shadow-2xl">
              <ul>
                {navItems.map((item, index) => (
                  <li key={index} className="p-4">
                    <a
                      className="text-neutral-700 "
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigation(item.href);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex space-x-6 pt-2">
                <a
                  href="#"
                  className="py-2 px-3  text-neutral-600 border border-neutral-500 rounded-md"
                  onClick={() => setMobileDrawerOpen(false)}
                >
                  Mi Cuenta
                </a>
                <a
                  href="#"
                  className="py-2 px-3  text-white font-semibold rounded-md bg-linear-to-r from-[#d52a80] to-[#ffbd46]"
                  onClick={() => setMobileDrawerOpen(false)}
                >
                  Entrar
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
