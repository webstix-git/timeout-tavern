import { permanentRedirect } from "next/navigation";
import { ROUTES } from "@/data/content";

export default function DinnerPage() {
  permanentRedirect(ROUTES.menu);
}
