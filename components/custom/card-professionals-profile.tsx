import { ArrowRight, Clock, MapPin, Star } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Suspense } from "react";
import NextAppointmentDate from "./next-appointment-date";

export enum professionalType {
  psychiatrist = "psychiatrist",
  psychologist = "psychologist",
}

const time = new Date().toLocaleDateString();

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

export default function CardProfessionalProfile({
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
    <Card className="md:w-1/2 relative">
      <CardContent className="flex flex-row justify-between">
        <div className="flex items-center">
          <div className="mr-4">
            <Avatar>
              <AvatarFallback>{avatarInitial}</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex flex-col">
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
        </div>
        <div>
          <div className="self-start flex flex-row items-center text-xs gap-1 right-4 absolute">
            <Star className="size-2" fill="#b45309" stroke="#b45309" />
            <p>{new Intl.NumberFormat("id").format(rating)}</p>
            <p className="text-gray-500">({scoreGiver})</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="font-bold">
          <p className="text-sm">Rp{new Intl.NumberFormat("id").format(fee)}</p>
        </div>
        <div className="flex items-center gap-2">
          <Suspense fallback={<p>Loading</p>}>
            <p className="text-xs">Next: {time}</p>
          </Suspense>
          <Button className="text-xs">
            Book appointment
            <ArrowRight />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
