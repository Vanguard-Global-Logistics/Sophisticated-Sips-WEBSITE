import LocationLanding from "@/components/public/LocationLanding";
import { LOCATIONS } from "@/lib/locations";

const page = LOCATIONS.hudson;

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/locations/hudson" },
  openGraph: { title: page.title, description: page.description, url: "/locations/hudson", type: "website", siteName: "Sophisticated Sips" },
};

export default function Hudson() {
  return <LocationLanding page={page} />;
}
