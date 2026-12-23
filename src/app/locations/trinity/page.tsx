import LocationLanding from "@/components/public/LocationLanding";
import { LOCATIONS } from "@/lib/locations";

const page = LOCATIONS.trinity;

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/locations/trinity" },
  openGraph: { title: page.title, description: page.description, url: "/locations/trinity", type: "website", siteName: "Sophisticated Sips" },
};

export default function Trinity() {
  return <LocationLanding page={page} />;
}
