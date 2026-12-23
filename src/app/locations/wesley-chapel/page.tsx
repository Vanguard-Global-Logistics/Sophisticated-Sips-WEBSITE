import LocationLanding from "@/components/public/LocationLanding";
import { LOCATIONS } from "@/lib/locations";

const page = LOCATIONS["wesley-chapel"];

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/locations/wesley-chapel" },
  openGraph: { title: page.title, description: page.description, url: "/locations/wesley-chapel", type: "website", siteName: "Sophisticated Sips" },
};

export default function WesleyChapel() {
  return <LocationLanding page={page} />;
}
