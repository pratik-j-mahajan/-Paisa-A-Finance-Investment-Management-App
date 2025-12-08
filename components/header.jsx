"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { PenBox, LayoutDashboard, TrendingUp, GraduationCap, Menu, X } from "lucide-react";
import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/nextjs";
import Image from "next/image";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user } = useUser();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-border">
      <nav className="container mx-auto px-4 py-3 xs:py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={closeMobileMenu}>
          <Image
            src={"/LOGO.png"}
            alt="Paisa+ Logo"
            width={200}
            height={60}
            className="h-10 xs:h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <SignedOut>
            <a href="#features" className="text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#testimonials" className="text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors">
              Testimonials
            </a>
          </SignedOut>

          <SignedIn>
            <Link href="/dashboard" className="flex items-center space-x-2 text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors">
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
            <Link href="/investments" className="flex items-center space-x-2 text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors">
              <TrendingUp className="h-4 w-4" />
              <span>Investments</span>
            </Link>
            <Link href="/learning" className="flex items-center space-x-2 text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors">
              <GraduationCap className="h-4 w-4" />
              <span>Learning</span>
            </Link>
          </SignedIn>
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <SignedOut>
            <SignInButton mode="modal">
              <Button variant="outline" size="sm">Login</Button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <Link href="/transaction/create">
              <Button size="sm" className="gap-2">
                <PenBox className="h-4 w-4" />
                <span>Add Transaction</span>
              </Button>
            </Link>
            <UserButton />
          </SignedIn>
        </div>

        {/* Mobile Menu Button & User Button */}
        <div className="flex md:hidden items-center space-x-3">
          <SignedIn>
            <UserButton />
          </SignedIn>

          <button
            onClick={toggleMobileMenu}
            className="p-2 rounded-md hover:bg-accent transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-[73px] xs:top-[81px] right-0 h-[calc(100vh-73px)] xs:h-[calc(100vh-81px)] w-[280px] xs:w-[320px] bg-background border-l border-border z-40 transform transition-transform duration-300 ease-in-out md:hidden ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full p-6 space-y-6 overflow-y-auto">
          <SignedOut>
            {/* Mobile Navigation - Signed Out */}
            <div className="flex flex-col space-y-4">
              <a
                href="#features"
                onClick={closeMobileMenu}
                className="text-lg font-medium text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors py-2"
              >
                Features
              </a>
              <a
                href="#testimonials"
                onClick={closeMobileMenu}
                className="text-lg font-medium text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors py-2"
              >
                Testimonials
              </a>
            </div>

            {/* Mobile Sign In Button */}
            <div className="pt-4 border-t border-border">
              <SignInButton mode="modal">
                <Button variant="outline" className="w-full" size="lg">
                  Login
                </Button>
              </SignInButton>
            </div>
          </SignedOut>

          <SignedIn>
            {/* Mobile Navigation - Signed In */}
            <div className="flex flex-col space-y-4">
              <Link
                href="/dashboard"
                onClick={closeMobileMenu}
                className="flex items-center space-x-3 text-lg font-medium text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors py-3 px-4 rounded-lg hover:bg-accent"
              >
                <LayoutDashboard className="h-5 w-5" />
                <span>Dashboard</span>
              </Link>
              <Link
                href="/investments"
                onClick={closeMobileMenu}
                className="flex items-center space-x-3 text-lg font-medium text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors py-3 px-4 rounded-lg hover:bg-accent"
              >
                <TrendingUp className="h-5 w-5" />
                <span>Investments</span>
              </Link>
              <Link
                href="/learning"
                onClick={closeMobileMenu}
                className="flex items-center space-x-3 text-lg font-medium text-gray-500 dark:text-gray-300 hover:text-foreground transition-colors py-3 px-4 rounded-lg hover:bg-accent"
              >
                <GraduationCap className="h-5 w-5" />
                <span>Learning</span>
              </Link>
            </div>

            {/* Mobile Add Transaction Button */}
            <div className="pt-4 border-t border-border mt-auto">
              <Link href="/transaction/create" onClick={closeMobileMenu}>
                <Button className="w-full gap-2" size="lg">
                  <PenBox className="h-5 w-5" />
                  <span>Add Transaction</span>
                </Button>
              </Link>
            </div>
          </SignedIn>
        </div>
      </div>
    </header>
  );
};

export default Header;
