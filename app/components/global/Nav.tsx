"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const path = usePathname();

  return (
    <nav className="bg-gray-100 p-4 flex gap-4 justify-center text-sm font-medium">
      
      <Link
        href="/"
        className={path === "/" ? "text-blue-600 font-bold" : ""}
      >
        Home
      </Link>

      <Link
        href="/sistema/paginas/curriculos"
        className={path.includes("/curriculos") ? "text-blue-600 font-bold" : ""}
      >
        Currículos
      </Link>

      <Link
        href="/sistema/paginas/curriculos/novo"
        className={path.includes("/novo") ? "text-blue-600 font-bold" : ""}
      >
        Novo
      </Link>

    </nav>
  );
}