
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "Works", href: "/works" },
    { name: "Contact", href: "/#contact" },
  ];

  // Original working scroll functionality
  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);

    if (pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const section = document.getElementById(sectionId);

    if (section) {
      window.scrollTo({
        top: section.offsetTop - 10,
        behavior: "smooth",
      });

      window.history.pushState(null, "", `/#${sectionId}`);
    }
  };

  // Handle navigation
  const handleNavigation = (name: string) => {
    if (name === "Works") {
      setMenuOpen(false);
      window.location.href = "/works";
      return;
    }

    if (name === "Home") {
      scrollToSection("home");
      return;
    }

    if (name === "Contact") {
      scrollToSection("contact");
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 pt-4">

      <nav className="relative max-w-7xl mx-auto flex items-center justify-between px-5 md:px-7 py-4 rounded-2xl border border-[#A9C0BB]/15 bg-[#071E23]/90 backdrop-blur-xl">

        {/* Logo */}
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center"
          aria-label="Go to homepage"
        >
          <Image
            src="/CnLogo.png"
            alt="Logo"
            width={160}
            height={60}
            priority
            className="h-8 w-auto md:h-10 object-contain"
          />
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">

          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.name)}
              className="text-sm text-[#A9C0BB] hover:text-[#FFD3AE] transition-colors duration-300"
            >
              {link.name}
            </button>
          ))}

        </div>

        {/* Chat Button - Desktop */}
        <button
          onClick={() => scrollToSection("contact")}
          className="hidden md:inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFD3AE] text-[#071E23] text-sm font-medium hover:bg-[#F4EFE6] transition-all duration-300 group"
        >
          Chat with us

          <ArrowUpRight
            size={16}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="md:hidden text-[#F4EFE6] p-2"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full mt-3 p-5 rounded-2xl border border-[#A9C0BB]/15 bg-[#10343A] shadow-2xl md:hidden">

            <div className="flex flex-col gap-1">

              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavigation(link.name)}
                  className="w-full text-left px-4 py-3 rounded-xl text-[#F4EFE6] hover:bg-[#071E23] hover:text-[#FFD3AE] transition-all duration-300"
                >
                  {link.name}
                </button>
              ))}

            </div>

            {/* Mobile Chat Button */}
            <button
              onClick={() => scrollToSection("contact")}
              className="mt-4 flex items-center justify-center gap-2 w-full px-5 py-3 rounded-full bg-[#FFD3AE] text-[#071E23] font-medium"
            >
              Chat with us
              <ArrowUpRight size={17} />
            </button>

          </div>
        )}

      </nav>
    </header>
  );
}
