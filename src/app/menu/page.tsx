import { Suspense } from "react";
import MenuView from "@/components/MenuView";

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="wrap section">Loading menu…</div>}>
      <MenuView />
    </Suspense>
  );
}
