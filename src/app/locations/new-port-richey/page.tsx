import LocationLanding from "@/components/public/LocationLanding";
import { LOCATIONS } from "@/lib/locations";

const page = LOCATIONS["new-port-richey"];

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/locations/new-port-richey" },
  openGraph: { title: page.title, description: page.description, url: "/locations/new-port-richey", type: "website", siteName: "Sophisticated Sips" },
};

export default function NewPortRichey() {
  return <LocationLanding page={page} />;
}
