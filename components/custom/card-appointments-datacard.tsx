import { Calendar, LucideIcon } from "lucide-react";
import { Card } from "../ui/card";
import React from "react";

interface Props {
    title: string;
    number: number;
    Icon: LucideIcon;
}

export default function CardAppointmentsDatacard({ title, number, Icon }:Props) {
  return (
    <Card className="flex flex-row flex-1 rounded-md p-3">
      <div className="flex my-1 items-center justify-center aspect-square rounded-md bg-[#e8f4f1]">
        <Icon className="text-[#0f766e]" />
      </div>
      <div className="flex flex-col justify-between">
        <p className="text-xl font-bold">{number}</p>
        <p className="text-xs text-gray-600">{title}</p>
      </div>
    </Card>
  );
}
