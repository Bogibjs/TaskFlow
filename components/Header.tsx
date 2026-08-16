"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Начало", href: "/" },
  { label: "Табло", href: "/dashboard" },
  { label: "Задачи", href: "/tasks" },
  { label: "Learning", href: "/learning" },
  { label: "Проекти", href: "/projects" },
  { label: "Настройки", href: "/settings" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
        <Link href="/" className="text-2xl font-black tracking-tight text-slate-900">
          TaskFlow
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-100 p-1 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  isActive
                    ? "border border-slate-200 bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:bg-white hover:text-slate-900",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          v2
        </span>
      </div>
    </header>
  );
}
