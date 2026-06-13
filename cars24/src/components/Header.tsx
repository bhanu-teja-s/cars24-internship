import React, { useState } from "react";
import {
  Car,
  Calendar,
  Package,
  FileText,
  HelpCircle,
  Users,
  Menu,
  Heart,
  User,
  ChevronDown,
  Bell,
} from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { useAuth } from "@/context/AuthContext";
const Header = () => {
  const navItems = [
    { name: "Buy used car", href: "/buy-car" },
    { name: "Sell car", href: "/sell-car" },
    { name: "Car finance", href: "/finance" },
    { name: "New cars", href: "/new-cars" },
    { name: "Car services", href: "/services" },
  ];
  const menuItems = [
    { label: "My Appointments", icon: Calendar, link: "/appointments" },
    { label: "My Bookings", icon: Package, link: "/bookings" },
    { label: "My Orders", icon: FileText, link: "/orders" },
    { label: "Resources", icon: FileText, link: "/resources" },
    { label: "RC Transfer Status", icon: FileText, link: "/rc-transfer" },
    { label: "Become Our Partner", icon: Users, link: "/partner" },
    { label: "FAQ", icon: HelpCircle, link: "/faq" },
    { label: "Referral Wallet", icon: Users, link: "/referrals" },
    {
  label: "Notification Settings",
  icon: Bell,
  link: "/notifications",
},
  ];
  // const user = {
  //   id: "1",
  //   avatar_url: "https://github.com/shadcn.png",
  //   email: "giris@gmail.com",
  //   full_name: "John Doe",
  //   phone: "+1234567890",
  //   created_at: new Date().toISOString(),
  // };
  const { user, signOut } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications] = useState([
  {
    title: "Appointment Confirmed",
    message: "Your appointment has been scheduled.",
  },
  {
    title: "Price Drop Alert",
    message: "A car in your wishlist has dropped in price.",
  },
]);
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Cars24</span>
            <div className="flex items-center">
              <span className="bg-blue-600 text-white font-bold py-1 px-2 rounded-md text-lg">
                CARS
              </span>
              <span className="text-orange-500 font-bold text-lg">24</span>
            </div>
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-8">
          {navItems.map((item) => (
            <div key={item.name} className="relative group">
              <Link
                href={item.href}
                className="flex items-center text-sm font-medium text-gray-900 hover:text-blue-600"
              >
                {item.name}
              </Link>
            </div>
          ))}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-sm text-gray-700 hover:text-blue-600"
          >
            <Heart className="mr-1 h-4 w-4" />
            <span>Wishlist</span>
          </Button>
          <DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button
      variant="ghost"
      size="sm"
      className="relative text-sm text-gray-700 hover:text-blue-600"
    >
      <Bell className="h-5 w-5" />

      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
        {notifications.length}
      </span>
    </Button>
  </DropdownMenuTrigger>

  <DropdownMenuContent align="end" className="w-80">
    {notifications.map((notification, index) => (
      <DropdownMenuItem
        key={index}
        className="flex flex-col items-start"
      >
        <span className="font-semibold">
          {notification.title}
        </span>

        <span className="text-xs text-gray-500">
          {notification.message}
        </span>
      </DropdownMenuItem>
    ))}
  </DropdownMenuContent>
</DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-500"
              >
                {user ? (
                  <>
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                      {user?.fullName ? (
                        <div className="w-full h-full bg-gray-200 text-gray-700 flex items-center justify-center text-sm font-medium uppercase">
                          {user.fullName.charAt(0)}
                        </div>
                      ) : (
                        <User className="w-5 h-5 text-gray-500" />
                      )}
                    </div>
                    <span className="ml-2">{user.fullName}</span>
                  </>
                ) : (
                  <>
                    <span>Account</span>
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72">
              {user ? (
                <>
                  <DropdownMenuItem asChild>
                    <Link
                      href="/profile"
                      className="w-full flex items-center gap-2"
                    >
                      Profile Settings
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    className="text-red-600 focus:bg-muted"
                    onClick={signOut}
                  >
                    Sign Out
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />
                </>
              ) : (
                <>
                  <DropdownMenuItem asChild>
                    <Link
                      href="/login"
                      className="w-full px-4 py-3 text-center text-white bg-orange-500 rounded-md hover:bg-orange-600 transition-colors"
                    >
                      LOG&nbsp;IN / SIGN&nbsp;UP
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />
                </>
              )}

              {/* Common menu items */}
              {menuItems.map(({ label, icon: Icon, link }) => (
                <DropdownMenuItem asChild key={label}>
                  <Link href={link} className="flex items-center gap-3 w-full">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    {label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>

              {mobileMenuOpen && (
  <div className="fixed inset-0 z-50 bg-white p-6">
    <button
      className="mb-6 text-black font-medium"
      onClick={() => setMobileMenuOpen(false)}
    >
      ✕ Close
    </button>

    <div className="flex flex-col gap-6">
  {navItems.map((item) => (
    <Link
      key={item.name}
      href={item.href}
      onClick={() => setMobileMenuOpen(false)}
      className="text-lg text-black font-medium"
    >
      {item.name}
    </Link>
  ))}

  <hr className="my-2" />

  <Link
    href="/login"
    onClick={() => setMobileMenuOpen(false)}
    className="text-lg text-black font-medium"
  >
    Login / Sign Up
  </Link>

  <Link
    href="/notifications"
    onClick={() => setMobileMenuOpen(false)}
    className="text-lg text-black font-medium"
  >
    Notification Settings
  </Link>

  <Link
    href="/referrals"
    onClick={() => setMobileMenuOpen(false)}
    className="text-lg text-black font-medium"
  >
    Referral Wallet
  </Link>

  <Link
    href="/profile"
    onClick={() => setMobileMenuOpen(false)}
    className="text-lg text-black font-medium"
  >
    Profile
  </Link>
</div>
  </div>
)}

    </header>
  );
};

export default Header;
