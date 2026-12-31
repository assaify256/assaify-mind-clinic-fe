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
import CardUpcomingAppointment from "@/components/custom/card-upcoming-appointment";
import CardProfessionals from "@/components/custom/card-professionals";
import CardProfessionalProfile, {
  professionalType,
} from "@/components/custom/card-professionals-profile";
import { Suspense } from "react";

const latofont = Lato({
  weight: "400",
});

export default function Home() {
  return (
    <main className="flex flex-col bg-slate-100 p-8 max-w-full">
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
            <Suspense>
              <CardProfessionals
                title="Psychiatrist"
                description="Medication support"
                href="/psychiatrist"
              />
              <CardProfessionals
                title="Psychologist"
                description="Safe space to feel understood"
                href="/psychologist"
              />
            </Suspense>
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
              fee={200000}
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
              fee={200000}
            />
          </div>
        </div>
        <div className="hidden md:flex md:w-80"></div>
      </div>
    </main>
  );
}
