import Link from "next/link";
import IndexGroups from "@/components/IndexGroups";
import PageHero from "@/components/PageHero";
import { ROUTES, STORE } from "@/data/content";
import { NOT_FOUND_GROUPS } from "@/data/siteIndex";

export default function NotFound() {
  return (
    <div className="util-page">
      <PageHero
        img={STORE.patioVolleyball}
        alt="TimeOut Tavern patio"
        eyebrow="404"
        title="Page not found"
        lead="That page wandered off. Grab a seat below or head back home."
        actions={
          <>
            <Link className="btn btn-green" href={ROUTES.home}>
              Go home
            </Link>
            <Link className="btn btn-ghost" href={ROUTES.contact}>
              Contact us
            </Link>
          </>
        }
      />

      <section className="index-page section">
        <div className="wrap index-groups-simple">
          <div className="index-404-intro">
            <h2 className="display">Looking for something?</h2>
            <p>Browse the main pages below and jump to what you need.</p>
          </div>
          <IndexGroups groups={NOT_FOUND_GROUPS} variant="simple" />
        </div>
      </section>
    </div>
  );
}
