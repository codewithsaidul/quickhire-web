"use client"; // Interactive part handles state

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavLink {
  name: string;
  href: string;
}

export default function MobileMenu({ navLinks }: { navLinks: NavLink[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      {/* Trigger Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
        className="text-black bg-transparent rounded-full cursor-pointer hover:text-primary hover:bg-transparent hover:border-primary border border-[#D6DDEB]"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {/* Dropdown Overlay */}
      {isOpen && (
        <div className="absolute left-0 top-16 z-50 w-full border-t border-b border-slate-200 bg-white p-6 shadow-xl animate-in fade-in slide-in-from-top-5 duration-300">
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-slate-700 hover:text-blue-600"
              >
                {link.name}
              </Link>
            ))}
            <hr className="my-2 border-slate-100" />
            <div className="flex flex-col gap-3">
              <Button variant="outline" className="w-full py-6 text-base">
                Login
              </Button>
              <Button className="w-full bg-blue-600 py-6 text-base hover:bg-blue-700">
                Sign Up
              </Button>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
