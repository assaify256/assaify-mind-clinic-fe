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
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  ArrowRight,
  Calendar,
  CalendarIcon,
  Clock,
  Heart,
  LocateIcon,
  MapPin,
  Sparkles,
  Star,
  Stethoscope,
  Video,
} from "lucide-react";
import { Lato } from "next/font/google";
import { Item, ItemContent } from "@/components/ui/item";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import CardUpcomingAppointment from "@/components/custom/card-upcoming-appointment";
import CardProfessionals from "@/components/custom/card-professionals";
import CardProfessionalProfile, {
  professionalType,
} from "@/components/custom/card-professionals-profile";

const latofont = Lato({
  weight: "400",
});

export default function Home() {
  return (
    <main className="flex flex-col bg-slate-100 min-h-full p-8 max-w-full">
      <div className="flex justify-between mb-6">
        <div className="flex flex-col">
          <p className="text-[#0f766e] uppercase text-xs font-semibold">
            Tuesday, December 22 2026
          </p>
          <p className="text-3xl font-bold my-2">Good Morning, User</p>
          <p className="text-gray-600 text-xs">
            Your healthcare journey starts here.
          </p>
        </div>
        <Item
          variant="outline"
          className="hidden md:flex md:flex-col p-4 justify-center w-fit h-fit bg-white"
        >
          <ItemContent className="flex flex-row items-center ">
            <div className="mr-2 p-2 rounded-md bg-[#e8f4f1]">
              <Sparkles className="text-[#0f766e] size-4" />
            </div>
            <div className="flex flex-col">
              <p className="text-gray-600 text-xs">
                Small steps, better health.
              </p>
              <p className="text-xs">We're glad you're here.</p>
            </div>
          </ItemContent>
        </Item>
      </div>
      <div className="flex">
        <div className="md:flex-1">
          <CardUpcomingAppointment />
          <div className="flex flex-col mt-6 mb-4">
            <h2 className="font-bold text-lg">Find the right care</h2>
            <p className="text-gray-500 text-xs">
              Choose a specialist to get started
            </p>
          </div>
          <div className="flex gap-2 flex-col md:flex-row">
            <CardProfessionals
              title="Psychiatrist"
              description="Medication support"
            />
            <CardProfessionals
              title="Psychologist"
              description="Safe space to feel understood"
            />
          </div>
          <div className="mt-6 mb-4">
            <p className="text-[#0f766e] uppercase text-xs font-semibold">
              Handpicked for you
            </p>
            <p className="font-bold">Professionals to know</p>
          </div>
          <div className="flex flex-col md:flex-row gap-3">
            <CardProfessionalProfile
              avatarInitial="S"
              expertiseList={["Depression", "Anxiety"]}
              location="Central Jakarta"
              professionalName="dr. Sarah Sp.KJ"
              professionalType={professionalType.psychiatrist}
              rating={4.9}
              scoreGiver={120}
              workExperience={12}
            />
            <CardProfessionalProfile
              avatarInitial="S"
              expertiseList={["Depression", "Anxiety"]}
              location="Central Jakarta"
              professionalName="dr. Sarah Sp.KJ"
              professionalType={professionalType.psychiatrist}
              rating={4.9}
              scoreGiver={120}
              workExperience={12}
            />
          </div>
        </div>
        <div className="hidden md:flex md:w-80"></div>
      </div>
      {/* <div className="grid grid-cols-2 gap-4 p-4">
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
      </div> */}
    </main>
  );
}
