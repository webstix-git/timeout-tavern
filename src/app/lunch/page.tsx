import { redirect } from "next/navigation";
import { ROUTES } from "@/data/content";

export default function LunchPage() {
  redirect(ROUTES.menu);
}
