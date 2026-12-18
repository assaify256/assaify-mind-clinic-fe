import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { SquareUser } from "lucide-react";
import Image from "next/image";

export default function Page() {
  return (
    <div className="flex flex-col">
      <div className="flex">
        <div className="w-1/4">
          <h2>Filter</h2>
          <h3>Professional Type</h3>
          <FieldGroup className="">
            <Field orientation="horizontal">
              <Checkbox name="psychologist" />
              <FieldContent>
                <FieldLabel htmlFor="psychologist">Psychologist</FieldLabel>
              </FieldContent>
            </Field>
          </FieldGroup>
          <FieldGroup className="">
            <Field orientation="horizontal">
              <Checkbox name="counsellor" />
              <FieldContent>
                <FieldLabel htmlFor="counsellor">Counsellor</FieldLabel>
              </FieldContent>
            </Field>
          </FieldGroup>
          <FieldGroup className="">
            <Field orientation="horizontal">
              <Checkbox name="psychiatrist" />
              <FieldContent>
                <FieldLabel htmlFor="psychiatrist">Psychiatrist</FieldLabel>
              </FieldContent>
            </Field>
          </FieldGroup>
          <Separator />
          <h3>Rating</h3>
          <FieldGroup className="">
            <Field orientation="horizontal">
              <Checkbox name="psychiatrist" />
              <FieldContent>
                <FieldLabel htmlFor="psychiatrist">
                  4 stars and above
                </FieldLabel>
              </FieldContent>
            </Field>
          </FieldGroup>
          <FieldGroup className="">
            <Field orientation="horizontal">
              <Checkbox name="psychiatrist" />
              <FieldContent>
                <FieldLabel htmlFor="psychiatrist">
                  3 stars and above
                </FieldLabel>
              </FieldContent>
            </Field>
          </FieldGroup>
          <FieldGroup className="">
            <Field orientation="horizontal">
              <Checkbox name="psychiatrist" />
              <FieldContent>
                <FieldLabel htmlFor="psychiatrist">
                  2 stars and above
                </FieldLabel>
              </FieldContent>
            </Field>
          </FieldGroup>
          <Separator />
          <h3>Availability</h3>
          <RadioGroup defaultValue="option-one">
            <div className="flex items-center gap-3">
              <RadioGroupItem value="option-one" id="option-one" />
              <Label htmlFor="option-one">Available</Label>
            </div>
            <div className="flex items-center gap-3">
              <RadioGroupItem value="option-two" id="option-two" />
              <Label htmlFor="option-two">Any</Label>
            </div>
          </RadioGroup>
          <Separator />
        </div>
        <div className="flex flex-col w-full">
          <h2>Professional</h2>
          <div className="grid grid-cols-3 gap-6 m-6">
            <Card className=" h-50"></Card>
            <Card className=" h-50"></Card>
            <Card className=" h-50"></Card>
            <Card className=" h-50"></Card>
          </div>
        </div>
      </div>
    </div>
  );
}
