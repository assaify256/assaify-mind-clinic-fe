"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { useQueryState } from "nuqs";

const items: string[] = ["all", "psychiatrist", "psychologist"];

export default function ComboboxBrowse() {
  const [selected, setSelected] = useQueryState("filter", {defaultValue: "all"})
  
  return (
    //@ts-expect-error
    <Select value={selected} onValueChange={setSelected}>
      <SelectTrigger className="bg-white flex-1 w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="p-2">
        <SelectItem value="all">All</SelectItem>
        <SelectItem value="psychiatrist">Psychiatrist</SelectItem>
        <SelectItem value="psychologist">Psychologist</SelectItem>
      </SelectContent>
    </Select>
  );
}
