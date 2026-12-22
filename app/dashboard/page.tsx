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

const latofont = Lato({
  weight: "400",
});

export default function Home() {
  return (
    <main className="flex flex-col bg-slate-100 min-h-full p-8">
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
          className="flex flex-col p-4 justify-center w-fit h-fit bg-white"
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
        <div className="flex-2">
          <Card>
            <CardHeader className="flex justify-between">
              <p className="uppercase text-xs text-gray-600">
                Upcoming Appointment
              </p>
              <Badge>Confirmed</Badge>
            </CardHeader>
            <CardContent>
              <div className="flex items-center mb-4">
                <Avatar className="size-12 mr-4">
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <p className="font-bold text-lg">dr. Sarah, Sp.KJ</p>
                  <p className="text-sm text-gray-600">Psychiatrist</p>
                </div>
              </div>
              <Separator />
              <div className="flex my-4 items-center text-gray-600 text-xs">
                <div className="flex items-center mr-4">
                  <CalendarIcon className="size-4 mr-2" />
                  <p>December 22, 2026</p>
                </div>
                <div className="flex items-center mr-4">
                  <Clock className="size-4 mr-2" />
                  <p>10:00 - 11:00</p>
                </div>
                <div className="flex items-center mr-4">
                  <Video className="size-4 mr-2" />
                  <p>Online Meeting (Video Call)</p>
                </div>
              </div>
              <Separator />
            </CardContent>
            <CardFooter className="flex justify-between border-none bg-white pt-0">
              <p className="text-xs text-gray-600">APT-00002</p>
              <div className="flex items-center text-[#0f766e]">
                <p className="text-xs">View Details</p>
                <ArrowRight className="size-3" />
              </div>
            </CardFooter>
          </Card>
          <div className="flex flex-col mt-6 mb-4">
            <h2 className="font-bold text-lg">Find the right care</h2>
            <p className="text-gray-500 text-xs">
              Choose a specialist to get started
            </p>
          </div>
          <div className="flex gap-2">
            <Item variant="outline" className="bg-white w-1/2 p-4">
              <ItemContent className="flex flex-row justify-between items-center">
                <div className="flex">
                  <div className="bg-[#e8f4f1] p-2 rounded-lg mr-2">
                    <Stethoscope className="text-[#0f766e]" />
                  </div>
                  <div className="flex flex-col text-sm justify-between">
                    <p>Psychiatrist</p>
                    <p className="text-gray-500 text-xs">Medication Support</p>
                  </div>
                </div>
                <div>
                  <ArrowRight className="text-gray-500" />
                </div>
              </ItemContent>
            </Item>
            <Item variant="outline" className="bg-white w-1/2 p-4">
              <ItemContent className="flex flex-row justify-between items-center">
                <div className="flex">
                  <div className="bg-[#e8f4f1] p-2 rounded-lg mr-2">
                    <Heart className="text-[#0f766e]" />
                  </div>
                  <div className="flex flex-col text-sm justify-between">
                    <p>Psychologist</p>
                    <p className="text-gray-500 text-xs">
                      Safe space to feel understood
                    </p>
                  </div>
                </div>
                <div>
                  <ArrowRight className="text-gray-500" />
                </div>
              </ItemContent>
            </Item>
          </div>
          <div className="mt-6 mb-4">
            <p className="text-[#0f766e] uppercase text-xs font-semibold">
              Handpicked for you
            </p>
            <p className="font-bold">Professionals to know</p>
          </div>
          <div className="flex gap-2">
            <Card className="w-1/2 relative">
              <CardContent className="flex flex-row justify-between">
                <div className="flex items-center">
                  <div className="mr-4">
                    <Avatar>
                      <AvatarFallback>SJ</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex flex-col">
                    <div>
                      <p className="text-sm font-bold">dr. Sarah, Sp.KJ</p>
                    </div>

                    <p className="text-xs text-gray-500">Psychiatrist</p>
                    <div className="flex items-center text-xs my-2 text-gray-500 gap-4">
                      <div className="flex flex-row gap-1">
                        <MapPin className="size-4" />
                        <p>Central Jakarta</p>
                      </div>
                      <div className="flex flex-row gap-1">
                        <Clock className="size-4" />
                        <p>12 years experience</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge className="rounded-sm bg-slate-100 text-gray-500 text-xs">
                        Anxiety
                      </Badge>
                      <Badge className="rounded-sm bg-slate-100 text-gray-500 text-xs">
                        Depression
                      </Badge>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="self-start flex flex-row items-center text-xs gap-1 right-4 absolute">
                    <Star className="size-2" fill="#b45309" stroke="#b45309" />
                    <p>4.9</p>
                    <p className="text-gray-500">(120)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="w-1/2 relative">
              <CardContent className="flex flex-row justify-between">
                <div className="flex items-center">
                  <div className="mr-4">
                    <Avatar>
                      <AvatarFallback>SJ</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex flex-col">
                    <div>
                      <p className="text-sm font-bold">dr. Sarah, Sp.KJ</p>
                    </div>

                    <p className="text-xs text-gray-500">Psychiatrist</p>
                    <div className="flex items-center text-xs my-2 text-gray-500 gap-4">
                      <div className="flex flex-row gap-1">
                        <MapPin className="size-4" />
                        <p>Central Jakarta</p>
                      </div>
                      <div className="flex flex-row gap-1">
                        <Clock className="size-4" />
                        <p>12 years experience</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge className="rounded-sm bg-slate-100 text-gray-500 text-xs">
                        Anxiety
                      </Badge>
                      <Badge className="rounded-sm bg-slate-100 text-gray-500 text-xs">
                        Depression
                      </Badge>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="self-start flex flex-row items-center text-xs gap-1 right-4 absolute">
                    <Star className="size-2" fill="#b45309" stroke="#b45309" />
                    <p>4.9</p>
                    <p className="text-gray-500">(120)</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="flex-1"></div>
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
