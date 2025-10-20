"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "../../../public/icons/logo.png";

import { ShoppingCart, Globe } from 'lucide-react';


const NavigationBar = () => {
  const pathname = usePathname();

  const navItems = [
    { href: "/panel", label: "Панель" },
    { href: "/marketplace", label: "Маркетплейс" },
    { href: "/formulator", label: "Формулятор" },
    { href: "/tutorial", label: "Обучение" },
  ];

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <div className="flex  w-full items-center fixed top-0 justify-between gap-4 px-6 py-2 bg-white border-b border-gray-200">
      <div className="flex items-center gap-2">
        <Image
        src={logo}
          width={24}
          height={24}
          alt="logo"
        />
        <div className="grid items-center">
          <Link
            href="/"
            className="text-[18px] font-bold text-gray-900 hover:text-gray-700 transition-colors"
          >
            CosmoTech
          </Link>
          <span className="text-gray-500 text-[14px]">by CosmoHome</span>
        </div>
      </div>

      <div className="flex-1 flex justify-start">
        <nav className="flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-medium text-base transition-colors duration-200 py-2 ${
                isActive(item.href)
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <Globe color="black" size={16} className="cursor-pointer" />
        <Link
          href="/support"
          className="flex items-center text-gray-600 rounded-lg transition-colors duration-200 text-sm"
        >
          Поддержка
        </Link>

        <ShoppingCart color="black" size={16} className="cursor-pointer" />

        <div className="rounded-full bg-blue-600 items-center justify-center px-2 py-1">
          <span className="text-[14px]">FS</span>
        </div>

      </div>
    </div>
  );
};

export default NavigationBar;
