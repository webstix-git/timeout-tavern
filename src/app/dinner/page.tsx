import { redirect } from "next/navigation";
import { ROUTES } from "@/data/content";

export default function DinnerPage() {
  redirect(ROUTES.menu);
}
