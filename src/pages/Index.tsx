import { Clock, MapPin, Phone, Navigation } from "lucide-react";
import heroImage from "@/assets/hero-tobacco.jpg";

const SHOP_ADDRESS = "8800 Nagykanizsa, Templom tér 12.";
const SHOP_COORDS = { lat: 46.4579, lng: 16.9603 };

const openingHours = [
  { day: "Hétfő", hours: "6:00 – 18:30" },
  { day: "Kedd", hours: "6:00 – 18:30" },
  { day: "Szerda", hours: "6:00 – 18:30" },
  { day: "Csütörtök", hours: "6:00 – 18:30" },
  { day: "Péntek", hours: "6:00 – 18:30" },
  { day: "Szombat", hours: "6:00 – 14:30" },
  { day: "Vasárnap", hours: "Zárva" },
];

const Index = () => {
  const today = new Date().getDay(); // 0=Sun, 1=Mon...
  const todayIndex = today === 0 ? 6 : today - 1;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${SHOP_COORDS.lat},${SHOP_COORDS.lng}`;
  const appleMapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(SHOP_ADDRESS)}&ll=${SHOP_COORDS.lat},${SHOP_COORDS.lng}`;
  const googleEmbedUrl = `https://www.google.com/maps?q=${SHOP_COORDS.lat},${SHOP_COORDS.lng}&z=16&output=embed`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[400px] overflow-hidden">
        <img
          src={heroImage}
          alt="Kiskanizsai Dohánybolt"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={800}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--hero-overlay)" }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-4 tracking-tight">
            Kiskanizsai Dohánybolt
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-md">
            Minőségi dohánytermékek és sorsjegyek
          </p>
        </div>
      </section>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        {/* Opening Hours & Address */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Hours */}
          <div className="bg-card rounded-lg border border-border p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-6 h-6 text-accent-foreground" />
              <h2 className="text-2xl font-display font-semibold text-card-foreground">
                Nyitvatartás
              </h2>
            </div>
            <ul className="space-y-3">
              {openingHours.map((item, i) => (
                <li
                  key={item.day}
                  className={`flex justify-between py-2 px-3 rounded-md transition-colors ${
                    i === todayIndex
                      ? "bg-primary/10 font-semibold text-primary"
                      : "text-card-foreground"
                  }`}
                >
                  <span>{item.day}</span>
                  <span>{item.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Links */}
          <div className="bg-card rounded-lg border border-border p-8 shadow-sm flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-accent-foreground" />
              <h2 className="text-2xl font-display font-semibold text-card-foreground">
                Cím és elérhetőség
              </h2>
            </div>
            <p className="text-card-foreground text-lg mb-2">{SHOP_ADDRESS}</p>
            <p className="flex items-center gap-2 text-muted-foreground mb-8">
              <Phone className="w-4 h-4" /> +36 30 123 4567
            </p>

            <div className="mt-auto flex flex-col sm:flex-row gap-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-md font-medium hover:opacity-90 transition-opacity"
              >
                <Navigation className="w-4 h-4" />
                Google Maps
              </a>
              <a
                href={appleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-5 py-3 rounded-md font-medium hover:opacity-90 transition-opacity border border-border"
              >
                <Navigation className="w-4 h-4" />
                Apple Maps
              </a>
            </div>
          </div>
        </div>

        {/* Embedded Map */}
        <section>
          <h2 className="text-2xl font-display font-semibold text-foreground mb-4">
            Térkép
          </h2>
          <div className="rounded-lg overflow-hidden border border-border shadow-sm aspect-video">
            <iframe
              title="Kiskanizsai Dohánybolt helye a térképen"
              src={googleEmbedUrl}
              className="w-full h-full"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} Kiskanizsai Dohánybolt. Minden jog fenntartva.
      </footer>
    </div>
  );
};

export default Index;
