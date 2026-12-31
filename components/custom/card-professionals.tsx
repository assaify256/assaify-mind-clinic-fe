"use client";

import { ArrowRight, Stethoscope } from "lucide-react";
import { Item, ItemContent } from "../ui/item";
import { useRouter, useSearchParams } from "next/navigation";

interface Props {
  title: string;
  description: string;
  href: string;
}

export default function CardProfessionals({ title, description, href }: Props) {
  // const params = new URLSearchParams();
  const router = useRouter();
  const handleClick = () => {
    router.replace(`/dashboard/browse?filter=${title.toLowerCase()}`);
  };

  return (
    <Item
      variant="outline"
      className="bg-white p-4 cursor-pointer hover:border-[#0f766e]"
      onClick={handleClick}
    >
      <ItemContent className="flex flex-row justify-between items-center">
        <div className="flex">
          <div className="bg-[#e8f4f1] p-2 rounded-lg mr-2">
            <Stethoscope className="text-[#0f766e]" />
          </div>
          <div className="flex flex-col text-sm justify-between">
            <p>{title}</p>
            <p className="text-gray-500 text-xs">{description}</p>
          </div>
        </div>
        <div>
          <ArrowRight className="text-gray-500" />
        </div>
      </ItemContent>
    </Item>
  );
}
