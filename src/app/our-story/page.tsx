import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { MAPS_URL, ORDER_URL, ROUTES, STORE, VALUES } from "@/data/content";
import { PAGE_SEO, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(PAGE_SEO.ourStory);

const MILESTONES = [
  {
    title: "Wingfest winners",
    text: "Award-winning Tatonka and Parmaracha wing sauces that put us on the map.",
  },
  {
    title: "Best of the Best Bar/Grill",
    text: "Voted Best of the Best Bar/Grill by Visit Bluff Country.",
  },
  {
    title: "Giving back locally",
    text: "We support local sports teams, businesses, and families through donations and sponsorships.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        img={STORE.exterior}
        alt="TimeOut Tavern storefront in La Crescent"
        eyebrow="Our Story · Est. 2014"
        title="Part of the family since 2014"
        lead="For 12 years, TimeOut Tavern has been La Crescent's place to eat, drink, and cheer on Minnesota sports."
      />

      <section className="section story-intro">
        <div className="wrap story-intro-grid">
          <div>
            <div className="eyebrow">Who we are</div>
            <h2 className="display about-section-title">Built for locals, visitors &amp; every game day</h2>
            <p className="about-lead">
              Locals, out-of-towners, sports teams, anyone that walks in the door, we want to make
              them feel like part of our family.
            </p>
            <p className="about-lead">
              We are always having a good time on and off the clock and want our customers to have
              the best experience possible. Most people come for the food and stay for the
              atmosphere.
            </p>
            <div className="about-actions">
              <a className="btn btn-navy" href={ORDER_URL} target="_blank" rel="noreferrer">
                Order Online
              </a>
              <a className="btn btn-green" href={MAPS_URL} target="_blank" rel="noreferrer">
                Get Directions
              </a>
            </div>
          </div>
          <div className="story-intro-media">
            <img
              src={STORE.interiorMural}
              alt="TimeOut Tavern logo mural inside the dining room"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section story-values">
        <div className="wrap">
          <div className="eyebrow">What we&apos;re known for</div>
          <h2 className="display about-section-title">
            Quality food. Welcoming atmosphere.
            <br />
            Strong local roots.
          </h2>
          <p className="about-lead about-lead-narrow">
            Come for the food. Stay for the atmosphere. Leave feeling like part of the family.
          </p>
          <div className="about-amenity-grid">
            {VALUES.map((v) => (
              <article key={v.title} className="about-amenity">
                <img src={v.img} alt={v.title} loading="lazy" decoding="async" />
                <div className="about-amenity-body">
                  <h3 className="display about-amenity-title">{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section story-community">
        <div className="wrap story-community-grid">
          <div className="story-photo-grid">
            <img src="/assets/web/cans-lineup.jpg" alt="Assorted canned cocktails on the patio" loading="lazy" decoding="async" />
            <img src="/assets/web/broasted-tray.jpg" alt="Broasted chicken dinner with fries and coleslaw" loading="lazy" decoding="async" />
            <img src="/assets/web/tatonka-flatbread-board.jpg" alt="Buffalo chicken flatbread with a glass of wine" loading="lazy" decoding="async" />
            <img src="/assets/web/chef-salad-cooler.jpg" alt="Chef's salad with cucumber cooler" loading="lazy" decoding="async" />
          </div>
          <div>
            <div className="eyebrow">Awards &amp; community</div>
            <h2 className="display about-section-title">Rooted in La Crescent</h2>
            <p className="about-lead">
              We take pride in homemade sauces, always-homemade soup and chili, and quality
              ingredients. We&apos;re a staple in town for Minnesota sports, with Barstool Bingo
              during Viking football games, bingo and meat raffles in fall and winter, and volleyball
              leagues every weeknight in the summer.
            </p>
            <div className="story-milestones">
              {MILESTONES.map((item) => (
                <div key={item.title} className="story-milestone">
                  <div className="story-milestone-title">{item.title}</div>
                  <div className="story-milestone-text">{item.text}</div>
                </div>
              ))}
            </div>
            <div className="about-actions">
              <Link className="btn btn-navy" href={ROUTES.aboutus}>
                Back to About Us
              </Link>
              <Link className="btn btn-outline" href={ROUTES.menu}>
                View menu
              </Link>
              <Link className="btn btn-green" href={ROUTES.contact}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
