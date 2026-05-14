import Link from "next/link";
import { ChevronDown, MapPin, Search, Calendar, Bell } from "lucide-react";

export default function Header() {
  return (
    <>
      <div className="bg-red-50 text-red-600 px-4 py-2 text-center text-sm flex justify-between items-center">
        <span></span>
        <div className="flex items-center gap-2 font-medium">
          <img src="https://dm6g3jbka53hp.cloudfront.net/static-images/header__app-upadate-banner__app-logo-v1.png" alt="App Logo" className="h-6 w-6" />
          ThePetNest App
          <div className="flex gap-0.5 text-yellow-400 text-xs">
            ★ ★ ★ ★ ★
          </div>
          <span className="text-gray-700">Get upto ₹100 off on app</span>
          <button className="bg-white border border-gray-300 px-3 py-0.5 rounded text-gray-700 hover:bg-gray-50 ml-2">Open</button>
        </div>
        <button className="text-gray-400 hover:text-gray-600">✕</button>
      </div>

      <header className="sticky top-0 z-50 w-full border-b bg-white">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold">ThePetNest</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <div className="relative group cursor-pointer h-20 flex items-center">
                <span className="flex items-center gap-1 font-medium hover:text-blue-600">
                  Home Services <ChevronDown className="h-4 w-4" />
                </span>
              </div>
              <div className="relative group cursor-pointer h-20 flex items-center">
                <span className="flex items-center gap-1 font-medium hover:text-blue-600">
                  ThePetNest <ChevronDown className="h-4 w-4" />
                </span>
              </div>
              <div className="relative group cursor-pointer h-20 flex items-center">
                <span className="flex items-center gap-1 font-medium hover:text-blue-600">
                  Social <ChevronDown className="h-4 w-4" />
                </span>
              </div>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:block px-4 py-2 text-sm font-medium hover:bg-gray-100 rounded-md">
              Become a Host
            </button>
            <button className="hidden md:block px-4 py-2 text-sm font-medium hover:bg-gray-100 rounded-md">
              Home services
            </button>
            <button className="hidden md:block px-4 py-2 text-sm font-medium hover:bg-gray-100 rounded-md">
              Shop
            </button>
            <button className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Login
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
