import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa"; // Icons for toggle button

const Navbar = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pathName = usePathname();

  const navList = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    // { name: "Team", href: "/team" },

    { name: "Contact", href: "/contact" },
  ];

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <div className="w-full z-50 bg-slate-100 fixed">
      <nav className="py-3 flex container-sk justify-between items-center">
        <div className="flex items-center gap-2">
          {/* Drawer Toggle Button for Small Devices */}
          <button aria-label='submit'
            onClick={toggleDrawer}
            className="lg:hidden md:hidden text-xl p-2"
          >
            {isDrawerOpen ? <FaTimes /> : <FaBars />}
          </button>
          <Link aria-label="link" href="/">
            <img 
              
              className="object-fill h-9 w-36"
              src="/assets/logo.svg"
              alt="Logo"
            />
          </Link>
        </div>

        {/* Navigation Links for Large Screens */}
        <div className="hidden md:flex items-center md:gap-10 lg:gap-15">
          {navList.map((item, index) => (
            <Link aria-label="link"
              href={item.href}
              key={index}
              className={`${
                item.name !== "Contact"
                  ? "font-semibold text-black font-poppins text-md leading-7 relative hover:border-none after:absolute after:w-0 after:h-[5px] after:bottom-0 after:bg-[#79D802] after:transition-all after:duration-200 after:ease-in-out after:rounded-full hover:after:w-full hover:after:left-0"
                  : "font-semibold text-white font-poppins text-md bg-[#79D802]  py-2 rounded-full px-6 "
              } 
              ${
                pathName === item.href
                  ? "after:w-full after:left-0 font-bold text-[#79D802] font-poppins"
                  : "after:left-1/2"
              }`}
              aria-labelledby="labeldiv"
            >
              <button 
                className={`nav_link leading-5 capitalize ${
                  item.name.toLowerCase() === "contact" ? "" : "pb-2"
                }`}
                aria-label="area-label"
              >
                {item.name}
              </button>
            </Link>
          ))}
        </div>
        <Link  aria-label="link" href='/contact' className="font-semibold me-2 md:hidden text-white font-poppins text-md bg-[#79D802]  py-2 rounded-full px-6">
          Contact
        </Link>

        {/* Drawer for Small Screens */}
        {isDrawerOpen && (
          <div className="fixed inset-0 z-40 flex">
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black opacity-50"
              onClick={toggleDrawer}
            ></div>

            {/* Drawer */}
            <div className="relative bg-white w-64 h-full shadow-lg flex flex-col p-4 font-poppins">
              <button  aria-label='submit' onClick={toggleDrawer} className="self-end mb-4">
                <FaTimes size={24} />
              </button>
              {navList.map((item, index) => (
                <Link aria-label="link"
                  href={item.href}
                  key={index}
                  onClick={toggleDrawer} // Close drawer on link click
                  className={`${
                    pathName === item.href
                      ? "font-extrabold text-[#79D802] font-poppins"
                      : "text-black"
                  } text-lg py-2`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
