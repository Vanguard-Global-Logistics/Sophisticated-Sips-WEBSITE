import LocationLanding from "@/components/public/LocationLanding";
import { LOCATIONS } from "@/lib/locations";

const page = LOCATIONS.zephyrhills;

export const metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/locations/zephyrhills" },
  openGraph: { title: page.title, description: page.description, url: "/locations/zephyrhills", type: "website", siteName: "Sophisticated Sips" },
};

export default function Zephyrhills() {
  return <LocationLanding page={page} />;
}
