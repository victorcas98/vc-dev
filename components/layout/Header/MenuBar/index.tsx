"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "About Me" },
  { href: "/contact", label: "Contact Me" },
  { href: "/articles", label: "See Articles" },
  { href: "/about-this-site", label: "About This Site" },
];

export default function MenuBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Desktop */}
      <nav className="hidden md:flex justify-evenly items-center w-full py-4 text-lg">
        {links.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors duration-300 ${
                isActive ? "text-primary" : "hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Mobile */}
      <div className="flex md:hidden justify-end p-4">
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          className="flex flex-col gap-1.5"
        >
          <span className="h-0.5 w-7 bg-text rounded" />
          <span className="h-0.5 w-7 bg-text rounded" />
          <span className="h-0.5 w-7 bg-text rounded" />
        </button>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <div className="flex justify-end p-4">
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="text-4xl text-text"
            >
              ×
            </button>
          </div>

          <nav className="flex flex-col items-center justify-center gap-8 h-[80vh] text-2xl">
            {links.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`transition-colors duration-300 ${
                    isActive ? "text-primary" : "hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}