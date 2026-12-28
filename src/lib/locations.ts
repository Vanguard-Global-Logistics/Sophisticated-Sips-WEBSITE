export type LocationFaq = { q: string; a: string };

export type LocationPageContent = {
  slug: string;
  city: string;
  county: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  script: string;
  lead: string;
  heroImage: string;
  heroAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqs: LocationFaq[];
};

const SHARED_CLOSE =
  "Call (813) 595-3536 or send the booking form with your date, venue, and guest count. Amy Lavold replies personally with a custom quote for Sophisticated Sips, the New Port Richey mobile espresso bar serving Tampa Bay.";

export const LOCATIONS: Record<string, LocationPageContent> = {
  "new-port-richey": {
    slug: "new-port-richey",
    city: "New Port Richey",
    county: "Pasco County",
    title: "Specialty Latte Bar & Coffee Catering New Port Richey, FL",
    description:
      "Sophisticated Sips is Amy Lavold's New Port Richey specialty latte bar for craft latte catering, iced latte catering, coffee catering, and sweet crepes across Pasco County and Tampa Bay.",
    kicker: "Home base in Pasco County",
    h1: "Specialty latte bar and coffee catering in New Port Richey",
    script: "named specialty lattes, iced lattes, and crepes from a local family trailer.",
    lead: "Sophisticated Sips is based in New Port Richey, Florida. Amy brings a staffed specialty latte bar, mobile espresso, iced latte catering, and a sweet crepe station to weddings, offices, schools, churches, and private parties.",
    heroImage: "/gallery/02-trailer-event.jpg",
    heroAlt: "The Sophisticated Sips coffee trailer at an evening event in Pasco County",
    sections: [
      {
        heading: "A New Port Richey coffee trailer built for local events",
        paragraphs: [
          "New Port Richey is home. Sophisticated Sips is Amy Lavold's Florida mobile espresso bar, not a franchise and not a New York namesake. The trailer is based here, the phone number is (813) 595-3536, and the website is sophisticatedsips.net. When a host in Sims Park, downtown New Port Richey, Holiday, or a nearby neighborhood wants real espresso at the event, the bar comes to them.",
          "Coffee catering in New Port Richey often means a morning office gathering, a school appreciation day, a church fellowship, or a backyard celebration. Guests can order a Café Latte, Americano, or espresso shot, or they can go cold with a Shaken Espresso, Iced Latte, or Iced Macchiato. The specialty lattes on this mobile latte bar are the Biscoff Latte, Lavender Honey Latte, and S'more Latte, served hot or iced. Italian sodas, Dirty Soda, and Hot Chocolate keep non-coffee guests included.",
          "Iced latte catering matters here because Pasco events run warm for most of the year. A shaded patio, a waterfront reception, or an afternoon market still needs drinks that stay refreshing. Sophisticated Sips builds iced lattes and other cold espresso drinks into every package instead of treating cold drinks as an afterthought.",
        ],
      },
      {
        heading: "Packages that match New Port Richey guest counts",
        paragraphs: [
          "The Signature Bar starts at $499 for up to 50 guests and covers a professional specialty latte bar with unlimited handcrafted hot and iced drinks. The Paris Experience starts at $999 for up to 100 guests and adds a live sweet crepe station with strawberry, banana, chocolate, and Nutella crepes. The Grand Experience starts at $1,999 for up to 200 guests and adds a luxury coffee cart, premium décor, personalized drink names, and priority staffing.",
          "Setup and breakdown are handled for you. Share the venue, the start time, and whether guests will be indoors, under a tent, or outside near the Cotee River or a neighborhood clubhouse. Amy confirms what the trailer needs on site before the event.",
        ],
      },
      {
        heading: "Weddings, corporate days, and neighborhood celebrations",
        paragraphs: [
          "Couples hosting in New Port Richey use the espresso bar after dinner, during cocktail hour, or as a late-night sendoff. Corporate teams use it for employee appreciation, open houses, and client mornings. Schools and churches book it for teacher appreciation, volunteer days, and fellowship hours. Private hosts book it for showers, birthdays, and holiday parties.",
          "From this home base the trailer also travels to Trinity, Hudson, Odessa, Land O' Lakes, Lutz, Wesley Chapel, Tampa, Clearwater, St. Petersburg, Zephyrhills, Spring Hill, and Brooksville. If your New Port Richey date is open, start with the booking form and Amy will confirm travel and timing.",
        ],
      },
      {
        heading: "How a New Port Richey booking actually works",
        paragraphs: [
          "A New Port Richey host usually starts with the date, the guest count, and the address. Amy replies with a custom quote and confirms whether the Signature Bar, Paris Experience, or Grand Experience fits the room. Morning school events, evening weddings, and weekend private parties all use the same trailer, but the service window and parking plan change with the venue.",
          "Because the business is based here, New Port Richey bookings are the shortest travel days on the calendar. That helps with early setups at churches and offices, and with evening wedding service after dinner. Guests still get the full menu: espresso drinks, iced latte catering, the Biscoff Latte, Lavender Honey Latte, S'more Latte, Italian sodas, Dirty Soda, Hot Chocolate, and sweet crepes when the package includes the crepe station.",
          "If you are comparing specialty latte bar options in New Port Richey or a mobile latte bar in Pasco County, look for published packages at $499, $999, and $1,999, named craft lattes, a real iced menu, and a local phone number. Then send the details through the booking form. Nearby pages cover Trinity, Hudson, and Tampa if your guest list stretches beyond Pasco County.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Sophisticated Sips based in New Port Richey?",
        a: "Yes. Sophisticated Sips is Amy Lavold's family-owned mobile espresso bar based in New Port Richey, Florida, serving Tampa Bay. The phone number is (813) 595-3536.",
      },
      {
        q: "Do you offer a specialty latte bar in New Port Richey?",
        a: "Yes. Sophisticated Sips is a New Port Richey specialty latte bar. Guests can order the Biscoff Latte, Lavender Honey Latte, and S'more Latte hot or iced, plus classic espresso drinks.",
      },
      {
        q: "Do you offer iced latte catering in New Port Richey?",
        a: "Yes. Iced latte catering includes Shaken Espresso, Iced Latte, Iced Macchiato, and iced versions of the Biscoff Latte, Lavender Honey Latte, and S'more Latte.",
      },
      {
        q: "How much does coffee catering cost in New Port Richey?",
        a: "Packages start at $499 for the Signature Bar, $999 for the Paris Experience with a crepe station, and $1,999 for the Grand Experience. Amy confirms the final quote from your date, venue, and guest count.",
      },
    ],
  },
  tampa: {
    slug: "tampa",
    city: "Tampa",
    county: "Hillsborough County",
    title: "Mobile Espresso Bar & Coffee Catering Tampa, FL",
    description:
      "Book Sophisticated Sips for mobile espresso bar service, coffee catering, and iced coffee catering in Tampa. Packages from $499. Based in New Port Richey.",
    kicker: "Hillsborough County events",
    h1: "Mobile espresso bar and iced coffee catering in Tampa",
    script: "a staffed coffee bar for Tampa weddings, offices, and celebrations.",
    lead: "Sophisticated Sips brings coffee catering and iced coffee catering to Tampa from its New Port Richey home base. The trailer serves downtown offices, Westshore meetings, South Tampa weddings, and private events across Hillsborough County.",
    heroImage: "/gallery/bci-corporate-catering.jpg",
    heroAlt: "Sophisticated Sips catering a corporate event in Tampa",
    sections: [
      {
        heading: "Coffee catering built for Tampa schedules",
        paragraphs: [
          "Tampa events move quickly. A Westshore office may want espresso before a client presentation. A downtown wedding may want iced lattes after dinner. A South Tampa shower may want a short, polished coffee service that does not take over the room. Sophisticated Sips is a mobile espresso bar: Amy's team arrives, sets the bar, serves handcrafted drinks, and breaks down when the service window ends.",
          "The Tampa menu is the same real menu used across Tampa Bay. Guests can order espresso drinks, the Biscoff Latte, Lavender Honey Latte, and S'more Latte, plus Hot Chocolate, Italian sodas, and Dirty Soda. Iced coffee catering is a core Tampa request because outdoor venues, rooftops, and afternoon receptions stay warm. Shaken Espresso, Iced Latte, and Iced Macchiato are made to order.",
          "Sophisticated Sips recently catered BCI Integrated Solutions in Tampa, setting the trailer in the parking lot for the team. That is the practical Tampa setup: a place to park, a service window, and a barista line that keeps people moving.",
        ],
      },
      {
        heading: "Tampa packages and what hosts should plan",
        paragraphs: [
          "The Signature Bar starts at $499 for up to 50 guests. The Paris Experience starts at $999 for up to 100 guests and includes a live crepe station with sweet crepes in strawberry, banana, chocolate, and Nutella. The Grand Experience starts at $1,999 for up to 200 guests. These are starting prices. Amy quotes Tampa events from the date, venue access, and guest count.",
          "Tell us whether the event is in a garage, a courtyard, a hotel drive, or an office lot. Tampa venues vary widely, and a clear arrival note helps the trailer set up without blocking guests. Coffee catering can stand alone, or the Paris Experience can add crepes as a dessert moment.",
        ],
      },
      {
        heading: "Tampa Bay coverage from a Pasco home base",
        paragraphs: [
          "Sophisticated Sips is not a Tampa storefront. It is Amy Lavold's New Port Richey mobile espresso bar that regularly travels into Hillsborough County. That matters for hosts comparing coffee catering Tampa options: you are booking a staffed trailer with published packages, a real menu, and a local Florida phone number, (813) 595-3536.",
          "The same team also serves Clearwater, St. Petersburg, Wesley Chapel, Trinity, and New Port Richey. If your Tampa date is set, request a quote and Amy will confirm travel from Pasco County.",
        ],
      },
      {
        heading: "Tampa weddings, offices, and private celebrations",
        paragraphs: [
          "Tampa wedding hosts often want coffee after dinner, when guests are ready for a latte or an iced espresso before the sendoff. Corporate hosts in Westshore, downtown, and nearby office parks often want a morning or midday window that feels like a perk rather than a cafeteria line. Private hosts in South Tampa and surrounding neighborhoods often want a short, polished bar for a shower or birthday. Sophisticated Sips can quote all three because the trailer is built as a mobile espresso bar, not a restaurant pop-up.",
          "Iced coffee catering is a frequent Tampa request for outdoor courtyards, rooftop hours, and afternoon receptions. Hot espresso remains available for guests who want a Café Latte or Americano. The Paris Experience adds sweet crepes when the host wants dessert from the same vendor. The Grand Experience is the larger-guest-count option when the event needs more presentation and staffing.",
          "Share the Tampa venue name, parking notes, and service hours when you request a quote. Amy confirms travel from New Port Richey and the setup plan before the event. Call (813) 595-3536 if you would rather talk through the date first.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you provide a mobile espresso bar in Tampa?",
        a: "Yes. Sophisticated Sips travels from New Port Richey to Tampa for weddings, corporate events, and private parties. Call (813) 595-3536 or use the booking form.",
      },
      {
        q: "Can Tampa guests order iced coffee?",
        a: "Yes. Iced coffee catering in Tampa includes Shaken Espresso, Iced Latte, Iced Macchiato, and iced signature lattes.",
      },
      {
        q: "Have you catered a corporate event in Tampa?",
        a: "Yes. Sophisticated Sips catered BCI Integrated Solutions in Tampa, with the trailer set up in the company parking lot.",
      },
    ],
  },
  clearwater: {
    slug: "clearwater",
    city: "Clearwater",
    county: "Pinellas County",
    title: "Mobile Espresso Bar & Iced Coffee Catering Clearwater, FL",
    description:
      "Clearwater coffee catering and iced coffee catering from Sophisticated Sips. Mobile espresso bar for beach events, offices, and weddings across Pinellas County.",
    kicker: "Pinellas County coffee catering",
    h1: "Mobile espresso bar and coffee catering in Clearwater",
    script: "iced coffee and espresso for Clearwater events.",
    lead: "Sophisticated Sips brings a mobile espresso bar to Clearwater for weddings, corporate events, and private celebrations. Iced coffee catering is part of the standard menu, which matters for beach, marina, and outdoor Pinellas gatherings.",
    heroImage: "/gallery/signature-drinks.jpg",
    heroAlt: "Signature iced espresso drinks from Sophisticated Sips",
    sections: [
      {
        heading: "Clearwater events need cold drinks as much as hot espresso",
        paragraphs: [
          "Clearwater hosts often plan around heat, humidity, and outdoor space. A beach ceremony, a Coachman Park gathering, a downtown office morning, or a backyard party in Clearwater all benefit from iced coffee catering alongside classic espresso. Sophisticated Sips serves Shaken Espresso, Iced Latte, and Iced Macchiato, plus iced Biscoff Latte, Lavender Honey Latte, and S'more Latte.",
          "Hot drinks still matter for morning services and cooler evenings: Café Latte, Americano, espresso shots, and Hot Chocolate. Italian sodas and Dirty Soda give guests a caffeine-optional choice. The Paris Experience adds sweet crepes with strawberry, banana, chocolate, and Nutella, which works well as a dessert station after a Clearwater dinner.",
          "This is coffee catering, not a drop-off urn. A barista makes each drink, the trailer or bar is styled for the event, and setup and breakdown are included in the package.",
        ],
      },
      {
        heading: "Clearwater packages from $499",
        paragraphs: [
          "The Signature Bar starts at $499 for up to 50 guests. The Paris Experience starts at $999 for up to 100 guests and includes the crepe station. The Grand Experience starts at $1,999 for up to 200 guests. Amy confirms the Clearwater quote after she sees the venue, the guest count, and the service hours.",
          "Beach and waterfront sites need a practical parking plan. Share access notes when you request a quote so the trailer can set up without crossing guest arrival paths. Indoor Clearwater venues usually need a nearby loading or parking spot and a clear service window.",
        ],
      },
      {
        heading: "Pinellas coverage from New Port Richey",
        paragraphs: [
          "Sophisticated Sips is based in New Port Richey and travels across Pinellas County, including Clearwater and St. Petersburg, as well as Tampa, Trinity, and Wesley Chapel. The business is Amy Lavold's Florida company. The website is sophisticatedsips.net and the phone is (813) 595-3536.",
          "If you are comparing iced coffee catering Clearwater options, look at the published menu, the three packages, and whether the vendor actually serves cold espresso drinks made to order. Then send the date and guest count so Amy can confirm availability.",
        ],
      },
      {
        heading: "Planning a Clearwater coffee bar",
        paragraphs: [
          "Clearwater hosts should decide early whether the bar will sit indoors, under cover, or outside. Beach and marina events usually need a parking plan and a weather note. Downtown and office events usually need a loading window. Sophisticated Sips uses those details to quote coffee catering accurately instead of guessing on the day of the event.",
          "Guest count drives the package. Up to 50 guests often fits the Signature Bar. Up to 100 guests can move to the Paris Experience with crepes. Up to 200 guests is the Grand Experience. Iced coffee catering is included in all three, which matters in Clearwater even when the host also wants hot espresso for a morning start.",
          "Clearwater is part of the Pinellas side of the Tampa Bay service area, along with St. Petersburg. The trailer still comes from New Port Richey, so travel time is confirmed with the quote. Send the date through the booking form or call (813) 595-3536.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you cater coffee in Clearwater?",
        a: "Yes. Sophisticated Sips provides mobile espresso bar service, coffee catering, and iced coffee catering in Clearwater and across Pinellas County.",
      },
      {
        q: "Is iced coffee available for Clearwater beach events?",
        a: "Yes. Iced espresso drinks are part of the regular menu, including Shaken Espresso, Iced Latte, Iced Macchiato, and iced signature lattes.",
      },
      {
        q: "What does Clearwater coffee catering cost?",
        a: "Packages start at $499, $999, and $1,999 depending on guest count and whether you add the crepe station or the Grand Experience.",
      },
    ],
  },
  "st-petersburg": {
    slug: "st-petersburg",
    city: "St. Petersburg",
    county: "Pinellas County",
    title: "Mobile Espresso Bar & Coffee Catering St. Petersburg, FL",
    description:
      "St. Petersburg mobile espresso bar for weddings, offices, and private events. Coffee catering and iced coffee catering from Sophisticated Sips, based in New Port Richey.",
    kicker: "St. Pete weddings and offices",
    h1: "Mobile espresso bar and coffee catering in St. Petersburg",
    script: "espresso, iced coffee, and crepes for St. Pete events.",
    lead: "Sophisticated Sips serves St. Petersburg with a staffed mobile espresso bar, coffee catering, and iced coffee catering. The trailer travels from New Port Richey to downtown St. Pete, waterfront venues, and neighborhood celebrations across Pinellas County.",
    heroImage: "/gallery/wedding-beach-luxury.jpg",
    heroAlt: "Amy Lavold pouring a latte at the Sophisticated Sips trailer",
    sections: [
      {
        heading: "A coffee bar that fits St. Petersburg celebrations",
        paragraphs: [
          "St. Petersburg events often mix design-minded venues with outdoor Florida weather. A downtown wedding may want a late espresso service. A waterfront reception may want iced coffee catering from the first guest arrival. A studio, gallery, or office may want a short corporate coffee window that still feels hosted. Sophisticated Sips brings the bar to the venue instead of asking guests to leave for coffee.",
          "The St. Pete menu stays faithful to the real catalog: espresso drinks, Shaken Espresso, Iced Latte, Iced Macchiato, Biscoff Latte, Lavender Honey Latte, S'more Latte, Hot Chocolate, Italian sodas, and Dirty Soda. Sweet crepes with strawberry, banana, chocolate, and Nutella are available with the Paris Experience and can be discussed for other packages when Amy builds the quote.",
          "Guests remember a drink made in front of them. That is the point of a mobile espresso bar in St. Petersburg: the coffee becomes part of the event rather than a tray in the corner.",
        ],
      },
      {
        heading: "St. Petersburg packages and planning notes",
        paragraphs: [
          "The Signature Bar starts at $499 for up to 50 guests. The Paris Experience starts at $999 for up to 100 guests with a live crepe station. The Grand Experience starts at $1,999 for up to 200 guests. Starting prices help hosts compare options; the final St. Petersburg quote depends on date, venue, and guest count.",
          "Downtown and waterfront venues can have tight load-in rules. Include the venue name, parking notes, and whether the bar will sit indoors or outside. Amy confirms what will work before the event.",
        ],
      },
      {
        heading: "Serving St. Pete from a Pasco family business",
        paragraphs: [
          "Sophisticated Sips is Amy Lavold's New Port Richey business, serving Tampa Bay including St. Petersburg, Clearwater, Tampa, Trinity, and Wesley Chapel. It is a Florida mobile espresso bar with phone (813) 595-3536 and website sophisticatedsips.net.",
          "If you are planning a St. Petersburg wedding or corporate event and want coffee catering with real iced drinks, send the date through the booking form. Nearby city pages cover Clearwater, Tampa, and New Port Richey if your guest list is spread across the bay.",
        ],
      },
      {
        heading: "What St. Petersburg hosts should send with a quote request",
        paragraphs: [
          "A useful St. Petersburg quote request includes the date, the venue, the guest count, and whether the coffee service is for a wedding, a corporate event, or a private party. Add a note if the bar needs to sit outdoors, because iced coffee catering becomes even more important in open-air St. Pete settings. Amy uses those details to recommend the Signature Bar, Paris Experience, or Grand Experience.",
          "St. Petersburg events often care about presentation. The trailer and bar are styled for the occasion, drinks are made in front of guests, and the Paris Experience can add sweet crepes as a dessert moment. Personalized drink names are part of the Grand Experience for hosts who want that extra touch.",
          "The business remains Amy Lavold's New Port Richey mobile espresso bar. St. Petersburg is a regular Tampa Bay service city, not a second storefront. Call (813) 595-3536 or use sophisticatedsips.net/book to start.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you bring a mobile espresso bar to St. Petersburg?",
        a: "Yes. Sophisticated Sips travels to St. Petersburg for weddings, corporate events, and private parties across Pinellas County.",
      },
      {
        q: "Can St. Pete guests get iced coffee catering?",
        a: "Yes. Iced coffee catering includes Shaken Espresso, Iced Latte, Iced Macchiato, and iced signature lattes.",
      },
      {
        q: "How do I book coffee catering in St. Petersburg?",
        a: SHARED_CLOSE,
      },
    ],
  },
  "wesley-chapel": {
    slug: "wesley-chapel",
    city: "Wesley Chapel",
    county: "Pasco County",
    title: "Mobile Espresso Bar & Coffee Catering Wesley Chapel, FL",
    description:
      "Wesley Chapel mobile espresso bar for schools, offices, weddings, and neighborhood events. Coffee catering and iced coffee catering from Sophisticated Sips.",
    kicker: "Pasco County, east of our home base",
    h1: "Mobile espresso bar and coffee catering in Wesley Chapel",
    script: "espresso and iced coffee for Wesley Chapel gatherings.",
    lead: "Sophisticated Sips brings coffee catering and iced coffee catering to Wesley Chapel from New Port Richey. The trailer serves schools, churches, offices, weddings, and private parties across this growing Pasco community.",
    heroImage: "/gallery/hero-trailer.jpg",
    heroAlt: "The Sophisticated Sips mobile espresso trailer ready for an event",
    sections: [
      {
        heading: "Wesley Chapel events are often family, school, and workplace gatherings",
        paragraphs: [
          "Wesley Chapel hosts a lot of practical celebrations: school appreciation mornings, church events, neighborhood parties, office openings, and weddings at local venues. A mobile espresso bar gives those events a hosted drink service without asking a volunteer to run a coffee urn. Sophisticated Sips sets up, serves, and breaks down.",
          "Because many Wesley Chapel events happen in warm weather, iced coffee catering is part of the offer. Guests can order Shaken Espresso, Iced Latte, Iced Macchiato, or an iced signature latte. Hot espresso, Hot Chocolate, Italian sodas, and Dirty Soda cover the rest of the line. The Biscoff Latte, Lavender Honey Latte, and S'more Latte are the signature drinks guests ask about by name.",
          "If the host wants dessert with the coffee, the Paris Experience adds a live sweet crepe station. Crepes are sweet only: strawberry, banana, chocolate, and Nutella combinations from the current menu.",
        ],
      },
      {
        heading: "Wesley Chapel packages",
        paragraphs: [
          "The Signature Bar starts at $499 for up to 50 guests and fits many school, church, and office events. The Paris Experience starts at $999 for up to 100 guests. The Grand Experience starts at $1,999 for up to 200 guests. Amy quotes Wesley Chapel events from the date, location, and guest count.",
          "Share whether the trailer will park at a school lot, a church campus, an office, or a private home. Access and timing matter more than a generic package name. Setup and breakdown are included.",
        ],
      },
      {
        heading: "A Pasco trailer that already knows the drive",
        paragraphs: [
          "Wesley Chapel is inside the regular Tampa Bay service area for Sophisticated Sips, along with Trinity, Land O' Lakes, Lutz, New Port Richey, and Tampa. The business is family-owned by Amy Lavold in New Port Richey. Call (813) 595-3536 or use sophisticatedsips.net to request a quote.",
          "Hosts comparing coffee catering Wesley Chapel options can review the menu, the pricing page, and the iced coffee catering page, then send the event details. Nearby city pages cover Trinity, Tampa, and New Port Richey.",
        ],
      },
      {
        heading: "Wesley Chapel schools, churches, and neighborhood events",
        paragraphs: [
          "Wesley Chapel has a high share of school and church calendars: teacher appreciation mornings, volunteer days, fellowship hours, and family celebrations. Those events often need a coffee bar that can arrive, serve a defined window, and leave without taking over the campus. Sophisticated Sips is built for that kind of coffee catering. The Signature Bar is the usual starting point for smaller guest counts, and larger community events can move up a package.",
          "Neighborhood and wedding hosts in Wesley Chapel often want iced coffee catering because afternoon events stay warm. Guests can still order hot espresso, Hot Chocolate, Italian sodas, or Dirty Soda. Signature lattes give the bar a more hosted feel than a standard coffee urn.",
          "Wesley Chapel sits in the Pasco side of the Tampa Bay service area, close to Lutz and Land O' Lakes and within reach of Tampa. Amy confirms travel from New Port Richey with the quote. Call (813) 595-3536 or send the booking form with the campus or venue address.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you serve Wesley Chapel?",
        a: "Yes. Sophisticated Sips provides mobile espresso bar service and coffee catering in Wesley Chapel and across Pasco County.",
      },
      {
        q: "Is the Signature Bar a fit for a Wesley Chapel school or church event?",
        a: "Often yes. The Signature Bar starts at $499 for up to 50 guests and includes hot and iced drinks, setup, and breakdown.",
      },
      {
        q: "Do you offer iced coffee catering in Wesley Chapel?",
        a: "Yes. Iced espresso drinks and iced signature lattes are part of the regular event menu.",
      },
    ],
  },
  trinity: {
    slug: "trinity",
    city: "Trinity",
    county: "Pasco County",
    title: "Mobile Espresso Bar & Coffee Catering Trinity, FL",
    description:
      "Trinity, FL mobile espresso bar for neighborhood events, schools, and weddings. Coffee catering and iced coffee catering from Sophisticated Sips in nearby New Port Richey.",
    kicker: "Minutes from our New Port Richey base",
    h1: "Mobile espresso bar and coffee catering in Trinity",
    script: "a local coffee trailer for Trinity events.",
    lead: "Trinity sits close to Sophisticated Sips' New Port Richey home base. Amy brings a mobile espresso bar, coffee catering, iced coffee catering, and sweet crepes to Trinity weddings, schools, churches, offices, and private parties.",
    heroImage: "/gallery/03-barista-pour.jpg",
    heroAlt: "A barista pouring latte art for a Sophisticated Sips guest",
    sections: [
      {
        heading: "Trinity is a natural service area for a New Port Richey trailer",
        paragraphs: [
          "Trinity events are often close to home for Sophisticated Sips. Neighborhood clubs, school campuses, church halls, and private homes in Trinity can host a mobile espresso bar without a long travel day. That makes coffee catering practical for weekday mornings and shorter celebration windows.",
          "Guests in Trinity get the same real menu used across Tampa Bay. Espresso drinks, iced coffee catering, signature lattes, Hot Chocolate, Italian sodas, and Dirty Soda are all available. The Biscoff Latte, Lavender Honey Latte, and S'more Latte can be served hot or iced. Sweet crepes with strawberry, banana, chocolate, and Nutella are the dessert option when the host wants more than drinks.",
          "Iced coffee catering is useful in Trinity for afternoon showers, outdoor school events, and warm-weather weddings. Cold espresso drinks are made to order, not poured from a dispenser.",
        ],
      },
      {
        heading: "Trinity packages for neighborhood guest counts",
        paragraphs: [
          "Many Trinity events fit the Signature Bar, which starts at $499 for up to 50 guests. Larger weddings and community events can move to the Paris Experience at $999 for up to 100 guests, with a live crepe station, or the Grand Experience at $1,999 for up to 200 guests. Amy confirms the quote after she sees the guest count and venue.",
          "Tell us if the event is in a clubhouse, a driveway, a school lot, or a backyard. A simple arrival plan keeps the trailer from competing with guest parking.",
        ],
      },
      {
        heading: "Local, family-owned, and easy to reach",
        paragraphs: [
          "Sophisticated Sips is Amy Lavold's Florida mobile espresso bar based in New Port Richey. Trinity, Odessa, Land O' Lakes, and nearby Pasco communities are regular service areas, along with Tampa, Clearwater, St. Petersburg, and Wesley Chapel. Phone (813) 595-3536. Website sophisticatedsips.net.",
          "If you are planning a Trinity event and want coffee catering with both hot espresso and iced coffee, start with the booking form. The pricing page lists what each package includes.",
        ],
      },
      {
        heading: "Trinity bookings from a nearby home base",
        paragraphs: [
          "Trinity hosts often book shorter windows: a school morning, a church fellowship, a clubhouse shower, or a backyard birthday. Because Trinity is close to New Port Richey, those events are practical for a mobile espresso bar. The trailer can arrive, serve coffee catering and iced coffee catering, and break down without a long travel day.",
          "Guest count still decides the package. Smaller Trinity events often fit the Signature Bar. Larger weddings and community gatherings can use the Paris Experience with crepes or the Grand Experience for up to 200 guests. The menu stays the same real catalog used across Tampa Bay.",
          "If your Trinity venue has limited parking, say so in the quote request. A clear arrival plan keeps the trailer from competing with guest cars. Call (813) 595-3536 or use the booking form on sophisticatedsips.net.",
          "Trinity hosts comparing coffee catering options can also review the New Port Richey page, the pricing page, and the iced coffee catering page before they book. The same Florida business, phone number, and menu apply in Trinity as in the rest of Tampa Bay.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you cater coffee in Trinity, FL?",
        a: "Yes. Trinity is close to the New Port Richey home base of Sophisticated Sips, and the trailer serves Trinity events regularly.",
      },
      {
        q: "Can a Trinity host book iced coffee catering?",
        a: "Yes. Iced coffee catering includes Shaken Espresso, Iced Latte, Iced Macchiato, and iced signature lattes.",
      },
      {
        q: "How much does a Trinity espresso bar cost?",
        a: "Packages start at $499, $999, and $1,999. Amy confirms the final quote from your date, venue, and guest count.",
      },
    ],
  },
  zephyrhills: {
    slug: "zephyrhills",
    city: "Zephyrhills",
    county: "Pasco County",
    title: "Mobile Espresso Bar & Coffee Catering Zephyrhills, FL",
    description:
      "Zephyrhills mobile espresso bar for coffee catering, iced coffee catering, and sweet crepes. Family-owned Sophisticated Sips, based in New Port Richey.",
    kicker: "East Pasco County",
    h1: "Mobile espresso bar and coffee catering in Zephyrhills",
    script: "espresso and iced coffee for Zephyrhills events.",
    lead: "Sophisticated Sips travels to Zephyrhills with a staffed mobile espresso bar. Coffee catering, iced coffee catering, and sweet crepes are available for schools, churches, offices, weddings, and private parties in east Pasco County.",
    heroImage: "/gallery/02-trailer-event.jpg",
    heroAlt: "The Sophisticated Sips coffee trailer at an evening event in Pasco County",
    sections: [
      {
        heading: "Zephyrhills hosts need a coffee bar that can travel east",
        paragraphs: [
          "Zephyrhills sits on the east side of Pasco County, farther from the coast than New Port Richey. Hosts there still want the same thing: real espresso, a friendly barista, and a setup that does not depend on a restaurant coffee station. Sophisticated Sips brings the trailer to the event, serves hot and iced drinks, and handles breakdown.",
          "Community events, church gatherings, school appreciation days, and private parties in Zephyrhills often include guests who want more than drip coffee. The menu includes espresso drinks, Shaken Espresso, Iced Latte, Iced Macchiato, Biscoff Latte, Lavender Honey Latte, S'more Latte, Hot Chocolate, Italian sodas, and Dirty Soda. Iced coffee catering is available for warm afternoons and outdoor receptions.",
          "Sweet crepes with strawberry, banana, chocolate, and Nutella can be added through the Paris Experience. That combination works well when a Zephyrhills host wants coffee and a dessert station from one vendor.",
        ],
      },
      {
        heading: "Zephyrhills packages and travel notes",
        paragraphs: [
          "The Signature Bar starts at $499 for up to 50 guests. The Paris Experience starts at $999 for up to 100 guests. The Grand Experience starts at $1,999 for up to 200 guests. Travel to Zephyrhills is part of the regular Tampa Bay service area; Amy confirms timing with the quote.",
          "Share the venue address, parking notes, and service hours. East Pasco sites can be campuses, halls, or private property, and a clear arrival window helps the trailer set up before guests arrive.",
        ],
      },
      {
        heading: "Family-owned in New Port Richey, serving Zephyrhills",
        paragraphs: [
          "Sophisticated Sips is Amy Lavold's Florida mobile espresso bar. It is based in New Port Richey and serves Zephyrhills, Hudson, Wesley Chapel, Trinity, Tampa, Clearwater, and St. Petersburg. Phone (813) 595-3536. Website sophisticatedsips.net.",
          "If you are planning a Zephyrhills event, review the pricing page and the menu, then send the date and guest count. Nearby city pages cover New Port Richey, Wesley Chapel, and Tampa.",
        ],
      },
      {
        heading: "East Pasco coffee catering without a local storefront",
        paragraphs: [
          "Zephyrhills does not need a downtown coffee shop for an event to have real espresso. Sophisticated Sips brings the mobile espresso bar to the host. That is useful for churches, schools, offices, and private properties that do not have a built-in café. Coffee catering and iced coffee catering travel with the trailer, along with Italian sodas, Dirty Soda, and Hot Chocolate for guests who want something else.",
          "Because Zephyrhills is farther east than the New Port Richey home base, hosts should send the address and service hours early. Amy confirms travel time with the quote. The Signature Bar, Paris Experience, and Grand Experience still apply, with starting prices of $499, $999, and $1,999.",
          "Zephyrhills is part of the regular Pasco County service area, along with Wesley Chapel, Trinity, Hudson, and New Port Richey. Call (813) 595-3536 or request a quote online if your date is set.",
          "If you are planning a Zephyrhills wedding or corporate morning, include the guest count and whether guests will want iced coffee. Amy can recommend the right package from those details.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you travel to Zephyrhills for coffee catering?",
        a: "Yes. Sophisticated Sips serves Zephyrhills from its New Port Richey base as part of the Pasco County and Tampa Bay service area.",
      },
      {
        q: "Is iced coffee catering available in Zephyrhills?",
        a: "Yes. Iced espresso drinks and iced signature lattes are part of the regular event menu.",
      },
      {
        q: "How do I book the Zephyrhills espresso trailer?",
        a: SHARED_CLOSE,
      },
    ],
  },
  hudson: {
    slug: "hudson",
    city: "Hudson",
    county: "Pasco County",
    title: "Mobile Espresso Bar & Coffee Catering Hudson, FL",
    description:
      "Hudson, FL mobile espresso bar for coffee catering and iced coffee catering. Sophisticated Sips is based in nearby New Port Richey and serves coastal Pasco events.",
    kicker: "Coastal Pasco County",
    h1: "Mobile espresso bar and coffee catering in Hudson",
    script: "espresso and iced coffee for Hudson events.",
    lead: "Hudson is close to Sophisticated Sips' New Port Richey home base. Amy brings a mobile espresso bar, coffee catering, iced coffee catering, and sweet crepes to Hudson weddings, schools, churches, offices, and private parties.",
    heroImage: "/gallery/hero-trailer.jpg",
    heroAlt: "The Sophisticated Sips mobile espresso trailer ready for a Hudson-area event",
    sections: [
      {
        heading: "Hudson events often sit close to the water and the heat",
        paragraphs: [
          "Hudson gatherings can be coastal, casual, and warm. A backyard party, a church event, a school morning, or a small wedding still benefits from a staffed coffee bar. Sophisticated Sips brings espresso, iced coffee catering, and a polished setup without asking guests to leave the property.",
          "The Hudson menu is the real Sophisticated Sips menu: espresso drinks, Shaken Espresso, Iced Latte, Iced Macchiato, Biscoff Latte, Lavender Honey Latte, S'more Latte, Hot Chocolate, Italian sodas, and Dirty Soda. Iced coffee catering is especially useful for afternoon Hudson events. Sweet crepes with strawberry, banana, chocolate, and Nutella are available with the Paris Experience.",
          "Because Hudson is near the home base, travel is straightforward. That helps hosts who want a shorter service window or a morning setup before a school or office event.",
        ],
      },
      {
        heading: "Hudson packages",
        paragraphs: [
          "The Signature Bar starts at $499 for up to 50 guests. The Paris Experience starts at $999 for up to 100 guests and includes a live crepe station. The Grand Experience starts at $1,999 for up to 200 guests. Amy confirms the Hudson quote from the date, venue, and guest count.",
          "Share parking and outdoor-versus-indoor notes. Coastal Pasco sites can be driveways, halls, or event lawns, and the trailer needs a stable place to set up.",
        ],
      },
      {
        heading: "A nearby Pasco coffee trailer",
        paragraphs: [
          "Sophisticated Sips is family-owned by Amy Lavold in New Port Richey. Hudson, Trinity, and New Port Richey are close service areas, and the trailer also travels to Tampa, Clearwater, St. Petersburg, Wesley Chapel, and Zephyrhills. Phone (813) 595-3536. Website sophisticatedsips.net.",
          "If you are planning a Hudson event, review pricing and the iced coffee catering page, then request a quote. Nearby city pages cover New Port Richey and Trinity.",
        ],
      },
      {
        heading: "Hudson coffee catering close to home",
        paragraphs: [
          "Hudson hosts often want a coffee bar that feels local because the town sits near the New Port Richey base. That proximity helps with morning school events, church gatherings, and private parties that do not need a long setup day. Sophisticated Sips still treats Hudson as a full coffee catering booking: published packages, a real menu, and a confirmed service window.",
          "Iced coffee catering is a practical Hudson request for afternoon and outdoor events. Hot espresso remains available for guests who want a Café Latte or Americano. Sweet crepes can be added with the Paris Experience when the host wants dessert from the same trailer.",
          "Hudson, New Port Richey, and Trinity form a tight Pasco cluster, and the trailer also travels farther into Tampa Bay when the date allows. Call (813) 595-3536 or send the booking form with the Hudson venue and guest count.",
          "Hudson hosts who want both coffee and dessert can ask about the Paris Experience crepe station. Strawberry, banana, chocolate, and Nutella crepes are the sweet options on the current menu. The Signature Bar remains the simpler choice when the event only needs drinks. Amy confirms the final Hudson quote after she sees the date and guest count.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you serve Hudson, FL?",
        a: "Yes. Hudson is close to the New Port Richey home base of Sophisticated Sips, and the trailer provides coffee catering and iced coffee catering there.",
      },
      {
        q: "Can Hudson guests order iced coffee?",
        a: "Yes. Iced espresso drinks and iced signature lattes are part of the regular menu.",
      },
      {
        q: "How much does coffee catering in Hudson cost?",
        a: "Packages start at $499, $999, and $1,999. Amy confirms the final quote from your date, venue, and guest count.",
      },
    ],
  },
};

export function locationWordCount(page: LocationPageContent) {
  const text = [
    page.lead,
    ...page.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ...page.faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join(" ");
  return text.trim().split(/\s+/).length;
}
