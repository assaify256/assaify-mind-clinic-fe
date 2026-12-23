import { ArrowRight, Stethoscope } from "lucide-react";
import { Item, ItemContent } from "../ui/item";

interface Props {
  title: string;
  description: string;
}

export default function CardProfessionals({ title, description }: Props) {
  return (
    <Item variant="outline" className="bg-white w-1/2 p-4">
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
