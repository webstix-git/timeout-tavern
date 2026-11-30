import { Suspense } from "react";
import MenuView from "@/components/MenuView";
import { LUNCH_TITLES, getSectionsByTitles } from "@/data/content";

export default function LunchPage() {
  const sections = getSectionsByTitles(LUNCH_TITLES);

  return (
    <Suspense fallback={<div className="wrap section">Loading lunch menu…</div>}>
      <MenuView
        sections={sections}
        hero={{
          eyebrow: "Served daily from 11 AM",
          title: "Lunch Menu",
          lead:
            "Starters, rolls, soup, favorites, burgers, sandwiches, wraps and salads — the quicker plates from our full menu, ready for the lunch hour or carry-out.",
          img: "/assets/web/reuben.jpg",
        }}
        links={[
          { href: "/dinner", label: "Dinner Menu" },
          { href: "/menu", label: "Full Menu" },
        ]}
      />
    </Suspense>
  );
}
