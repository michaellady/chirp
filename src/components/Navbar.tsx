"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Bird, Home, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const navItems = [
    {
      label: "Home",
      href: "/",
      icon: Home,
      active: pathname === "/",
    },
    {
      label: "Profile",
      href: session?.user?.username
        ? `/${session.user.username}`
        : "/",
      icon: User,
      active:
        !!session?.user?.username &&
        pathname === `/${session.user.username}`,
    },
  ];

  return (
    <nav className="sticky top-0 flex h-screen w-64 shrink-0 flex-col justify-between border-r border-border px-3 py-4">
      <div>
        {/* Logo */}
        <Link
          href="/"
          className="mb-6 flex items-center gap-2 rounded-full px-3 py-2 transition-colors hover:bg-[#1DA1F2]/10"
        >
          <Bird className="size-8 text-[#1DA1F2]" />
          <span className="text-xl font-bold text-foreground">Chirp</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-4 rounded-full px-4 py-3 text-lg transition-colors hover:bg-muted ${
                item.active ? "font-bold" : "font-normal"
              }`}
            >
              <item.icon
                className={`size-6 ${
                  item.active ? "stroke-[2.5px]" : ""
                }`}
              />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* User Info + Logout */}
      {session?.user && (
        <div className="border-t border-border pt-3">
          <div className="flex items-center gap-3 rounded-full px-3 py-2">
            <div className="flex size-10 items-center justify-center rounded-full bg-[#1DA1F2] text-white text-sm font-semibold">
              {session.user.name?.charAt(0).toUpperCase() ?? "?"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-foreground">
                {session.user.name}
              </p>
              <p className="truncate text-sm text-muted-foreground">
                @{session.user.username ?? "user"}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => signOut({ callbackUrl: "/login" })}
              title="Log out"
              className="shrink-0 text-muted-foreground hover:text-destructive"
            >
              <LogOut className="size-5" />
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
