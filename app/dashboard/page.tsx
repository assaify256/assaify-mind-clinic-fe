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
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Calendar } from "lucide-react";
import { Lato } from "next/font/google";

const latofont = Lato({
  weight: "400",
});

export default function Home() {
  return (
    <main className="flex flex-col bg-slate-100 min-h-full">
      <div className="grid grid-cols-2 gap-4 p-4">
        <Card className=" bg-slate-200 shadow-md">
          <CardContent>
            <p className={"text-4xl mx-4 mt-4 mb-2" + " " + latofont.className}>
              Welcome back, <span className=" text-cyan-800">User</span>
            </p>
            <p className="text-lg mx-4 mb-4">Here’s what’s next in your care.</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-200 shadow-md">
          <CardContent className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-green-400 rounded-md p-2 mr-4">
                <Calendar />
              </div>
              <div className="flex flex-col">
                <p>Upcoming Appointment</p>
                <p>Session with dr. Heru Sp.KJ</p>
                <p>Thu, Jan 14 · 10:30 AM · Video visit</p>
              </div>
            </div>
            <div>
              <Button className="bg-[#315A47]">
                View Appointment <ArrowRight />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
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
