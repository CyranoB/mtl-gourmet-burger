import config from "@/config";
import { getSEOTags } from "@/libs/seo";
import WaitingListHero from "@/components/WaitingListHero";

export const metadata = getSEOTags({
  title: `${config.appName} Waiting List | Book Local Professionals`,
  description: `Be the first to access ${config.appName} — the easiest way to find and book trusted local professionals.`,
});

export default function WaitingList() {
  return (
    <>
      <WaitingListHero />
    </>
  );
}
