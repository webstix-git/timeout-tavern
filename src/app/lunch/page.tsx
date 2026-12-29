import { permanentRedirect } from "next/navigation";
import { ROUTES } from "@/data/content";

export default function LunchPage() {
  permanentRedirect(ROUTES.menu);
}
