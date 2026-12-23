import LocationLanding from "@/components/public/LocationLanding";
import { LOCATIONS } from "@/lib/locations";

const page = LOCATIONS.clearwater;

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/locations/clearwater" },
  openGraph: { title: page.title, description: page.description, url: "/locations/clearwater", type: "website", siteName: "Sophisticated Sips" },
};

export default function Clearwater() {
  return <LocationLanding page={page} />;
}
