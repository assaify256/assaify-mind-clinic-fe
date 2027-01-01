import { CalendarIcon, Clock, MapPin, Video } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Card } from "../ui/card";
import { professionalType } from "./card-professionals-profile";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";

interface Props {
  avatarInitial: string;
  professionalName: string;
  professionalType: professionalType;
  location: string;
  workExperience: number;
  expertiseList: string[];
  rating: number;
  scoreGiver: number;
  fee: number;
}
export default function CardAppointmentsProfessionals({
  avatarInitial,
  professionalName,
  professionalType,
  location,
  workExperience,
  expertiseList,
  rating,
  scoreGiver,
  fee = 200000,
}: Props) {
  return (
    <Card className="flex flex-row p-4">
      <div className=" flex">
        <Avatar className="size-10">
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex-1 flex flex-col">
        <div className="flex flex-row justify-between">
          <div className="flex flex-col">
            <div className="flex flex-col">
              <p className="text-sm font-bold">{professionalName}</p>
              <p className="text-xs text-gray-500">{professionalType}</p>
            </div>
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
          </div>
          <div>
            <Badge className="">Confirmed</Badge>
          </div>
        </div>
        <Separator />
        <div className="flex justify-between items-center p-2">
          <p className="text-gray-600 text-xs uppercase">ID</p>
          <div className="flex gap-2">
            <Button className="text-xs" variant="destructive">
              Cancel Appointment
            </Button>
            <Button className="text-xs">Reschedule</Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
