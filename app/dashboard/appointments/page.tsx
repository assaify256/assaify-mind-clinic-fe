import CardAppointmentsDatacard from "@/components/custom/card-appointments-datacard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Item } from "@/components/ui/item";
import { ArrowRight, Calendar, Check, Clock } from "lucide-react";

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
      <div className="flex gap-4">
        <CardAppointmentsDatacard title="Upcoming" number={0} Icon={Calendar} />
        <CardAppointmentsDatacard title="Completed" number={0} Icon={Check} />
        <CardAppointmentsDatacard
          title="Awaiting Confirmation"
          number={0}
          Icon={Clock}
        />
      </div>
    </main>
  );
}
