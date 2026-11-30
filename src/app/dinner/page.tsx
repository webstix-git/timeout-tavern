import { Suspense } from "react";
import MenuView from "@/components/MenuView";
import { DINNER_TITLES, getSectionsByTitles } from "@/data/content";

export default function DinnerPage() {
  const sections = getSectionsByTitles(DINNER_TITLES);

  return (
    <Suspense fallback={<div className="wrap section">Loading dinner menu…</div>}>
      <MenuView
        sections={sections}
        hero={{
          eyebrow: "Evenings at the Tavern",
          title: "Dinner Menu",
          lead:
            "Award-winning wings, flatbreads, build-your-own pizza, broasted chicken and burgers. Starters, favorites and sides from the full menu too.",
          img: "/assets/web/broasted.jpg",
        }}
        links={[
          { href: "/lunch", label: "Lunch Menu" },
          { href: "/menu", label: "Full Menu" },
        ]}
      />
    </Suspense>
  );
}
