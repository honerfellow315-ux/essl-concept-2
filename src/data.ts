import type { IconType } from "react-icons";
import * as I from "react-icons/pi";

export type Role = "guard" | "office";
export type Item = [label: string, icon: IconType, color: string];

// Sample data only. Replace with API responses.
export const shifts = [
  { name: "A. Khan", site: "Liverpool One, L1 8JQ", time: "19:30 – 07:30", status: "On site" },
  { name: "S. Ahmed", site: "DHL Skelmersdale, WN8 8DY", time: "05:30 – 16:00", status: "Ended" },
  { name: "Unassigned", site: "Asda Benton, NE12 9SJ", time: "18:00 – 06:00", status: "No guard" },
  { name: "M. Raza", site: "Capita Runcorn, WA7 3QA", time: "17:30 – 05:30", status: "Missed call" },
];

export const quick: Item[] = [
  ["Call office", I.PiPhoneFill, "#21c7e9"], ["Location", I.PiMapPinFill, "#78d52c"],
  ["Talk", I.PiMicrophoneFill, "#813bea"], ["Scan NFC", I.PiContactlessPayment, "#ff6a3d"],
];

export const menu: Record<Role, [string, Item[]][]> = {
  guard: [
    ["My work", [["Timesheet", I.PiTimerFill, "#21c7e9"], ["Bidding", I.PiGavelFill, "#ff6a3d"],
      ["Messages", I.PiChatsFill, "#78d52c"], ["Documents", I.PiFilesFill, "#813bea"],
      ["Availability", I.PiCalendarCheckFill, "#78d52c"], ["History", I.PiClockCounterClockwise, "#21c7e9"]]],
    ["Account", [["My QR", I.PiQrCode, "#21c7e9"], ["News", I.PiNewspaperFill, "#ff6a3d"], ["Settings", I.PiGearFill, "#aab4d0"]]],
  ],
  office: [
    ["Operations", [["Make booking", I.PiPlusCircleFill, "#78d52c"], ["Messages", I.PiChatsFill, "#ff6a3d"],
      ["Live map", I.PiMapTrifold, "#21c7e9"], ["Push to talk", I.PiMicrophoneFill, "#813bea"],
      ["Broadcast", I.PiMegaphoneFill, "#ff6a3d"], ["Shift update", I.PiClockClockwise, "#78d52c"]]],
    ["Sites and people", [["Sites", I.PiBuildingsFill, "#21c7e9"], ["Clients", I.PiUsersThreeFill, "#813bea"],
      ["Employees", I.PiIdentificationBadgeFill, "#78d52c"], ["Reports", I.PiChartLineUp, "#ff6a3d"],
      ["Policies", I.PiShieldCheckFill, "#813bea"], ["Licences", I.PiIdentificationCardFill, "#21c7e9"]]],
    ["Forms and tags", [["Key form", I.PiKeyFill, "#ff6a3d"], ["Site visit", I.PiClipboardText, "#78d52c"],
      ["AI update", I.PiSparkleFill, "#813bea"], ["NFC tags", I.PiContactlessPayment, "#21c7e9"],
      ["QR codes", I.PiQrCode, "#21c7e9"], ["Feedback", I.PiStarFill, "#ff6a3d"]]],
  ],
};
