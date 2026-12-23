import { ArrowRight, CalendarIcon, Clock, Video } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Separator } from "../ui/separator";

export default function CardUpcomingAppointment() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row justify-between">
        <p className="uppercase text-xs text-gray-600">Upcoming Appointment</p>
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
        <div className="flex flex-col md:flex-row my-4 md:items-center text-gray-600 text-xs">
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
  );
}
