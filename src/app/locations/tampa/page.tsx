import LocationLanding from "@/components/public/LocationLanding";
import { LOCATIONS } from "@/lib/locations";

const page = LOCATIONS.tampa;

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/locations/tampa" },
  openGraph: { title: page.title, description: page.description, url: "/locations/tampa", type: "website", siteName: "Sophisticated Sips" },
};

export default function Tampa() {
  return <LocationLanding page={page} />;
}
