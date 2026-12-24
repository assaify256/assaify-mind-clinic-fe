"use client";
import { LucideIcon } from "lucide-react";
import { Button } from "../ui/button";
import { usePathname, useRouter } from "next/navigation";

interface Props {
  Icon: LucideIcon;
  title: string;
  href: `/${string}`;
}
export default function NavItem({ Icon, title, href }: Props) {
  const router = useRouter();
  const path = usePathname();
  console.log(path);
  return (
    <Button
      className={
        "flex justify-baseline py-6 hover:bg-mist-200 hover:text-teal-900" +
        " " +
        (path === href
          ? "bg-[#e8f4f1] text-[#0f766e]"
          : "bg-transparent text-gray-500")
      }
      onClick={() => router.push(href)}
    >
      <Icon className="mr-2" />
      <p className={path === href ? "font-bold": ""}>{title}</p>
    </Button>
  );
}
