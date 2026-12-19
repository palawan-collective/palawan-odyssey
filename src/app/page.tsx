import { Amuma } from "@/components/amuma";
import { DestinationIndex } from "@/components/destination-index";
import { EditorialIntro } from "@/components/editorial-intro";
import { EnquirySection } from "@/components/enquiry-section";
import { Experiences } from "@/components/experiences";
import { FaqSection } from "@/components/faq-section";
import { Hero } from "@/components/hero";
import { Interlude } from "@/components/interlude";
import { Itinerary } from "@/components/itinerary";
import { JournalIndex } from "@/components/journal-index";
import { RetreatCollection } from "@/components/retreat-collection";
import { RouteMap } from "@/components/route-map";
import { SectionNav } from "@/components/section-nav";
import { TransferPlanner } from "@/components/transfer-planner";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getSiteContent();
  return (
    <>
      <SectionNav />
      <Hero config={content.hero} branding={content.branding} />
      <EditorialIntro config={content.introduction} />
      <RetreatCollection config={content.collection} retreats={content.retreatsData} />

      <Interlude
        image={content.interludes.first.image}
        quote={content.interludes.first.quote}
        source={content.interludes.first.source}
      />

      <Itinerary config={content.journey} />
      <Experiences config={content.experiences} />
      <RouteMap config={content.routeMap} destinationsData={content.destinationsData} stops={content.journey.stops} />
      <DestinationIndex config={content.destinations} destinations={content.destinationsData} />

      <Interlude
        image={content.interludes.second.image}
        quote={content.interludes.second.quote}
        source={content.interludes.second.source}
      />

      <Amuma config={content.amuma} />
      <JournalIndex config={content.journalSection} articles={content.journalData} />
      <FaqSection config={content.faq} />
      <TransferPlanner config={content.transfers} />
      <EnquirySection config={content.enquiry} />
    </>
  );
}
