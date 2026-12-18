import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Image from "next/image";

import { Input } from "@/components/ui/input";
import { SquareUser } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col">
      <div>Notification</div>
      <div className="flex flex-col">
        <h2>Our Psychologists</h2>
        <div className="flex">
          <div className="flex-1 bg-amber-400">A</div>
          <div className="flex-1 bg-amber-400">A</div>
          <div className="flex-1 bg-amber-400">A</div>
          <div className="flex-1 bg-amber-400">More</div>
        </div>
      </div>
      <div className="flex flex-col">
        <h2>Our Counsellors</h2>
        <div className="flex">
          <div className="flex-1 bg-amber-400">A</div>
          <div className="flex-1 bg-amber-400">A</div>
          <div className="flex-1 bg-amber-400">A</div>
          <div className="flex-1 bg-amber-400">More</div>
        </div>
      </div>
      <div className="flex flex-col">
        <h2>Our Psychiatrists</h2>
        <div className="flex">
          <div className="flex-1 bg-amber-400">A</div>
          <div className="flex-1 bg-amber-400">A</div>
          <div className="flex-1 bg-amber-400">A</div>
          <div className="flex-1 bg-amber-400">More</div>
        </div>
      </div>
    </main>
  );
}
