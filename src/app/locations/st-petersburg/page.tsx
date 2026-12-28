import LocationLanding from "@/components/public/LocationLanding";
import { LOCATIONS } from "@/lib/locations";

const page = LOCATIONS["st-petersburg"];

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/locations/st-petersburg" },
  openGraph: { title: page.title, description: page.description, url: "/locations/st-petersburg", type: "website", siteName: "Sophisticated Sips" },
};

export default function StPetersburg() {
  return <LocationLanding page={page} />;
}
