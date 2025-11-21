"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Avatar } from "@/components/ui/avatar";
import { UserCircle2Icon, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/app/contexts/auth-context";

export default function Navbar() {
  const { isLogged, user, logout, isLoading } = useAuth();

  if (isLoading) {
    return (
      <header className="w-full px-6 sm:px-10 py-4 border-b border-border/60 ">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-2 shrink-0 w-32">
            <p className="text-xl font-bold tracking-wide ">
              <span className="text-green-700">F</span>reely
            </p>
          </div>
          <nav className="hidden md:flex flex-1 justify-center">
            <ul className="flex items-center gap-6">
              <li>
                <a href="#" className="hover:text-green-700/80 transition-colors">
                  Find talent
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-green-700/80 transition-colors">
                  Why us?
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-3 shrink-0 w-32 justify-end">
            {/* Loading skeleton */}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="w-full px-6 sm:px-10 py-4 border-b border-border/60 ">
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-2 shrink-0 w-32">
          <Link href="/">
            <p className="text-xl font-bold tracking-wide cursor-pointer">
              <span className="text-green-700">F</span>reely
            </p>
          </Link>
        </div>

        <nav className="hidden md:flex flex-1 justify-center">
          <ul className="flex items-center gap-6">
            <li>
              <Link href="/freelancer" className="hover:text-green-700/80 transition-colors">
                Find talent
              </Link>
            </li>
            <li>
              <Link href="/why-us" className="hover:text-green-700/80 transition-colors">
                Why us?
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3 shrink-0 w-32 justify-end">
          {!isLogged ? (
            <>
              <Link href="/login">
                <Button
                  variant="ghost"
                  className="cursor-pointer border hover:border-green-800 transition-colors  duration-300"
                >
                  Log In
                </Button>
              </Link>

              <Link href="/signup">
                <Button className="cursor-pointer bg-green-700 hover:bg-green-800 ">
                  Sign Up
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/dashboard">
                <Button className="cursor-pointer bg-green-700 hover:bg-green-800 ">
                  Dashboard
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger className="cursor-pointer flex items-center gap-2 align-bottom">
                  <Avatar>
                    <UserCircle2Icon className="w-full h-full shrink-0"></UserCircle2Icon>
                  </Avatar>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="cursor-pointer">
                  <DropdownMenuItem className="flex flex-col items-start">
                    <span className="font-semibold">{user?.name}</span>
                    <span className="text-xs text-muted-foreground">{user?.email}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <a href="#">Dashboard</a>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <a href="#">Profile</a>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-red-600"
                    onClick={logout}
                  >
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
