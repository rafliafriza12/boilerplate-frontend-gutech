"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/atoms/Button";
import { Avatar } from "@/components/atoms/Avatar";
import { useTheme } from "@/providers/theme-provider";
import { useAuth } from "@/providers/auth-provider";
import { APP_CONFIG, ROUTES } from "@/config/app.config";

/**
 * Header Component - Organism
 * Main navigation header component
 */

export interface HeaderProps {
  className?: string;
}

function Header({ className }: HeaderProps) {
  const { setTheme, resolvedTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/80",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href={ROUTES.HOME} className="flex items-center gap-2">
          <i className="ri-code-s-slash-line text-2xl text-blue-600" />
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {APP_CONFIG.NAME}
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href={ROUTES.HOME}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            Home
          </Link>
          {isAuthenticated && (
            <Link
              href={ROUTES.DASHBOARD}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            >
              Dashboard
            </Link>
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <i
              className={cn(
                "text-lg",
                resolvedTheme === "dark" ? "ri-sun-line" : "ri-moon-line"
              )}
            />
          </Button>

          {isAuthenticated && user ? (
            <div className="flex items-center gap-3">
              <Avatar src={user.avatar} name={user.name} size="sm" />
              <Button variant="ghost" size="sm" onClick={logout}>
                <i className="ri-logout-box-line" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href={ROUTES.LOGIN}>
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href={ROUTES.REGISTER}>
                <Button size="sm">Register</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export { Header };
