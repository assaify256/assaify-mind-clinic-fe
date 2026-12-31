import { professionalType } from "@/components/custom/card-professionals-profile";
import CardSearchProfessional from "@/components/custom/card-search-professional";
import ComboboxBrowse from "@/components/custom/combobox-browse";
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Input } from "@/components/ui/input";
import { InputGroup } from "@/components/ui/input-group";
import { Item, ItemContent, ItemHeader } from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Compass, Heart, Search, SlidersHorizontal } from "lucide-react";
import { Suspense } from "react";

export default function Page() {
  return (
    <main className="flex flex-col bg-slate-100 p-8">
      <div className="flex flex-col mb-6">
        <p className="text-[#0f766e] uppercase text-xs font-bold mb-2">
          Your care, your way
        </p>
        <h1 className="text-3xl font-bold mb-1">Find your professional</h1>
        <p className="text-gray-600 text-sm">
          Connect with trusted Psychiatrist and psychologists who are right for
          you.
        </p>
      </div>
      <div className="flex">
        <Item className="bg-[#e9f2ef] p-8 mb-4">
          <ItemContent className="flex flex-row justify-between items-center">
            <div className="flex flex-col">
              <span className="flex items-center text-[#0f766e] uppercase text-xs font-semibold mb-2">
                <Compass className="size-4 mr-1" />
                <p>Explore Care</p>
              </span>
              <p className="mb-2 text-2xl font-semibold max-w-3/5">
                A good first step starts with a conversation.
              </p>
              <p className="text-xs text-gray-600 max-w-3/5">
                Browse verified professionals and choose the care that feels
                right for you.
              </p>
            </div>
            <div className="flex">
              <div className="flex items-center justify-center w-28 h-28 rounded-full bg-[#d5e9e3]">
                <div className="flex items-center justify-center w-24 h-24 rounded-full bg-[#c6e1d9]  ">
                  <div className="flex items-center justify-center w-18 h-18 rounded-full bg-[#0f766e]">
                    <Heart className="text-white size-8" />
                  </div>
                </div>
              </div>
              <div className="w-10 h-10 bg-[#e8f4f1] rounded-full self-end -translate-x-2 border-[#c2dcd4] border-[1]"></div>
            </div>
          </ItemContent>
        </Item>
      </div>
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <div className="flex w-full gap-2">
          <InputGroup className="bg-white py-5 flex">
            <div className="mx-2">
              <Search className="text-gray-600 size-4" />
            </div>
            <Input className=" outline-0 border-0 border-transparent outline-transparent focus-visible:ring-0" />
          </InputGroup>
          <div className="flex flex-col w-1/5">
            <Suspense fallback={null}>
              <ComboboxBrowse />
            </Suspense>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <CardSearchProfessional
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
        <CardSearchProfessional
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
