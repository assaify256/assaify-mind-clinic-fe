"use client";

import { Bell } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import { SidebarTrigger } from "../ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { usePathname } from "next/navigation";
import { Fragment } from "react/jsx-runtime";
import Link from "next/link";
import React from "react";

export default function Header() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  return (
    <header className="flex py-4 items-center justify-between">
      <div className="flex items-center">
        <SidebarTrigger className="mx-2" />
        <Breadcrumb>
          <BreadcrumbList>
            {/* Static Home Link */}
            <BreadcrumbItem>
              <BreadcrumbLink
                render={<Link href="/">Home</Link>}
              ></BreadcrumbLink>
            </BreadcrumbItem>

            {segments.map((segment, index) => {
              // Build cumulative href: "/dashboard", then "/dashboard/settings"
              const href = `/${segments.slice(0, index + 1).join("/")}`;
              const isLast = index === segments.length - 1;

              // Format slug (e.g., "user-profile" -> "User Profile")
              const label = decodeURIComponent(segment)
                .replace(/-/g, " ")
                .replace(/\b\w/g, (char) => char.toUpperCase());

              return (
                <React.Fragment key={href}>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage>{label}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink
                        render={<Link href={href}>{label}</Link>}
                      ></BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="flex items-center">
        <p className="mr-4 text-gray-600 text-xs hidden md:flex">
          Your care, all in one place
        </p>
        <div className="mx-8">
          <Bell />
        </div>
        <div className="mr-8">
          <Avatar className="size-12">
            <AvatarImage />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
