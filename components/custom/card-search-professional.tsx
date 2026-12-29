import { ArrowRight, Clock, MapPin, Star } from "lucide-react";
import { Avatar, AvatarBadge, AvatarFallback } from "../ui/avatar";
import { Card } from "../ui/card";
import { Item } from "../ui/item";
import { Badge } from "../ui/badge";
import { professionalType } from "./card-professionals-profile";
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

export default function CardSearchProfessional({
  avatarInitial,
  professionalName,
  professionalType,
  location,
  workExperience,
  expertiseList,
  rating,
  scoreGiver,
  fee,
}: Props) {
  return (
    <Card className="flex flex-col md:flex-row p-4">
      <div className="flex items-center flex-1">
        <Avatar className="size-12 mr-4">
          <AvatarFallback>{avatarInitial}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col flex-1 h-full justify-center">
          <div>
            <p className="text-sm font-bold">{professionalName}</p>
          </div>
          <p className="text-xs text-gray-500">{professionalType}</p>
          <div className="flex items-center text-xs my-2 text-gray-500 gap-4">
            <div className="flex flex-row gap-1">
              <MapPin className="size-4" />
              <p>{location}</p>
            </div>
            <div className="flex flex-row gap-1">
              <Clock className="size-4" />
              <p>{workExperience} years experience</p>
            </div>
          </div>
          <div className="flex gap-2">
            {expertiseList &&
              expertiseList.map((badgeTitle) => (
                <Badge
                  key={badgeTitle.toString()}
                  className="rounded-sm bg-slate-100 text-gray-500 text-xs"
                >
                  {badgeTitle}
                </Badge>
              ))}
          </div>
        </div>
        <div className="self-start flex flex-row items-center text-xs gap-1">
          <Star className="size-2" fill="#b45309" stroke="#b45309" />
          <p>{new Intl.NumberFormat("id").format(rating)}</p>
          <p className="text-gray-500">({scoreGiver})</p>
        </div>
      </div>
      <Separator orientation="vertical" className="bg-gray-200 hidden md:flex" />
      <Separator orientation="horizontal" className="bg-gray-200 md:hidden" />
      <div className="flex md:flex-col items-center md:items-baseline gap-1 justify-between md:justify-baseline">
        <div className="flex flex-col gap-1.5">
          <p className="uppercase text-xs text-gray-600 hidden md:flex">
            Consultation Fee
          </p>
          <p className="font-bold">
            Rp{new Intl.NumberFormat("id").format(fee)}
          </p>
          <p className="text-xs text-gray-600">Next:</p>
        </div>
        <Button className="text-xs">
          Book Appointment <ArrowRight />
        </Button>
      </div>
    </Card>
  );
}
