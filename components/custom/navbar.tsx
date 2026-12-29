"use client"

import { CalendarClock, Home, UserRoundCog, UserRoundSearch } from "lucide-react";
import { SidebarGroup, SidebarGroupLabel } from "../ui/sidebar";
import NavItem from "./nav-item";

export default function Navbar() {
  return (
    <SidebarGroup className="flex flex-col gap-1 px-4">
      <SidebarGroupLabel>Menu</SidebarGroupLabel>
      <NavItem Icon={Home} title="Home" href="/dashboard" />
      <NavItem
        Icon={UserRoundSearch}
        title="Find Professionals"
        href="/dashboard/browse"
      />
      <NavItem
        Icon={CalendarClock}
        title="Appointments"
        href="/dashboard/appointments"
      />
      <NavItem
        Icon={UserRoundCog}
        title="Profile and Settings"
        href="/dashboard/my-profile"
      />
    </SidebarGroup>
  );
}
