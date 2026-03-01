import Link from 'next/link';
import { Button } from "@/components/ui/button";
import MobileMenu from './mobile-menu';
import Image from 'next/image';

export default function MainNavbar () {

  const navLinks = [
    { name: "Find Jobs", href: "/jobs" },
    { name: "Browse Companies", href: "/companies" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-1">
            <div className="w-10 h-10">
              <Image src="/logo.png" alt='quick hire logo' width={100} height={100} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#25324B]">
              QuickHire
            </span>
          </Link>

          {/* Desktop Navigation (Hidden on Mobile) */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-600  hover:text-primary cursor-pointer duration-700 hover:duration-700 rounded-none"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Action Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="text-sm font-semibold cursor-pointer duration-700 hover:duration-700 rounded-none hover:text-white">
            Sign In
          </Button>
          <Button className="bg-primary text-sm font-semibold hover:bg-secondary cursor-pointer duration-700 hover:duration-700 rounded-none">
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Toggle (Client Component) */}
        <MobileMenu navLinks={navLinks} />
      </div>
    </nav>
  );
};
