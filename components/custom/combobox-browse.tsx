"use client";

import { useState } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "../ui/combobox";
import { professionalType } from "./card-professionals-profile";

const items: (professionalType | "all")[] = [
  "all",
  professionalType.psychiatrist,
  professionalType.psychologist,
];

export default function ComboboxBrowse() {
  return (
    <Combobox items={items}>
      <ComboboxInput
        placeholder="All professionals"
        className="bg-white flex-1"
      />
      <ComboboxContent className="p-2">
        <ComboboxList>
          {items.map((item) => (
            <ComboboxItem
              value={item}
              key={item}
            >
              {item}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
