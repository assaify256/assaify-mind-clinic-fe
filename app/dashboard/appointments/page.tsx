import CardAppointmentsDatacard from "@/components/custom/card-appointments-datacard";
import CardAppointmentsProfessionals from "@/components/custom/card-appointments-professionals";
import { professionalType } from "@/components/custom/card-professionals-profile";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Item } from "@/components/ui/item";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, Calendar, Check, Clock, MapPin } from "lucide-react";

export default function Page() {
  return (
    <main className="flex flex-col bg-slate-100 p-8">
      <div className="flex justify-between mb-6">
        <div className="flex flex-col">
          <p className="text-[#0f766e] uppercase text-xs font-bold mb-2">
            Your care journey
          </p>
          <h1 className="text-3xl font-bold mb-1">Appointments</h1>
          <p className="text-gray-600 text-sm">
            Keep track of your upcoming visits and care history.
          </p>
        </div>
        <Button className="self-end text-xs p-4 rounded-sm">
          Book a visit
          <ArrowRight />
        </Button>
      </div>
      <div className="flex gap-4 mb-6">
        <CardAppointmentsDatacard title="Upcoming" number={0} Icon={Calendar} />
        <CardAppointmentsDatacard title="Completed" number={0} Icon={Check} />
        <CardAppointmentsDatacard
          title="Awaiting Confirmation"
          number={0}
          Icon={Clock}
        />
      </div>
      <div className="flex flex-col mb-4">
        <div className="flex flex-row justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-bold">Your visits</p>
            <p className="text-xs text-gray-600">
              All your care, in one place.
            </p>
          </div>
          <div className="flex w-1/5 self-end">
            <Select>
              <SelectTrigger className="w-180 bg-white">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Confirmed">Confirmed</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Canceled">Canceled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <CardAppointmentsProfessionals
          avatarInitial="S"
          expertiseList={["Depression", "Anxiety"]}
          location="Central Jakarta"
          professionalName="dr. Sarah Sp.KJ"
          professionalType={professionalType.psychiatrist}
          rating={4.9}
          scoreGiver={120}
          workExperience={12}
          fee={200000}
        />
        <CardAppointmentsProfessionals
          avatarInitial="S"
          expertiseList={["Depression", "Anxiety"]}
          location="Central Jakarta"
          professionalName="dr. Sarah Sp.KJ"
          professionalType={professionalType.psychiatrist}
          rating={4.9}
          scoreGiver={120}
          workExperience={12}
          fee={200000}
        />
      </div>
    </main>
  );
}
