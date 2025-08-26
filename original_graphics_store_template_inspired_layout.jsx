import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Search, BadgeCheck, MessageCircle, Facebook, Phone, ArrowRight, Star, Filter, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

// ======= CONFIG: Edit these =======
const STORE = {
  name: "Graphics Store Nepal",
  tagline: "Custom designs, delivered fast",
  phone: "+977-98XXXXXXXX",
  whatsapp: "https://wa.me/97798XXXXXXXX?text=Namaste!%20Malaai%20design%20order%20garna%20cha%20.",
  messenger: "https://m.me/your-facebook-page",
  email: "hello@yourstore.com",
  address: "Putalisadak, Kathmandu",
  heroImage: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1600&auto=format&fit=crop&q=80",
};

const CATEGORIES = [
  { id: "id", label: "ID Card" },
  { id: "festival", label: "Festival Design" },
  { id: "certificate", label: "Certificate" },
  { id: "condolence", label: "Condolence" },
  { id: "visiting", label: "Visiting Card" },
  { id: "logo", label: "Logo" },
  { id: "banner", label: "Banner/Flex" },
  { id: "social", label: "Social Media Post" },
];

// Sample products (replace images/text with your own original content)
const PRODUCTS = [
  {
    id: 1,
    title: "PVC ID Card – Corporate",
    price: 249,
    rating: 4.8,
    category: "id",
    tags: ["PVC", "Lamination"],
    img: "https://images.unsplash.com/photo-1587825140400-9f6c2a06f7d0?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    title: "Dashain Greeting Post – Nepali",
    price: 199,
    rating: 4.7,
    category: "festival",
    tags: ["Dashain", "Social"],
    img: "https://images.unsplash.com/photo-1520975922284-9e0ce8273a8e?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Professional Certificate Template",
    price: 299,
    rating: 4.9,
    category: "certificate",
    tags: ["Print Ready", "CMYK"],
    img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    title: "Condolence Banner (Black & White)",
    price: 149,
    rating: 4.6,
    category: "condolence",
    tags: ["Urgent", "A1"],
    img: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    title: "Minimal Visiting Card",
    price: 149,
    rating: 4.7,
    category: "visiting",
    tags: ["Matte", "Two-sided"],
    img: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    title: "Modern Logo Pack (3 Concepts)",
    price: 1999,
    rating: 5.0,
    category: "logo",
    tags: ["Branding", "Vector"],
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: 7,
    title: "Shop Front Flex Banner",
    price: 899,
    rating: 4.5,
    category: "banner",
    tags: ["Outdoor", "12x4 ft"],
    img: "https://images.unsplash.com/photo-1581368087045-7039760b0602?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: 8,
    title: "Instagram Post Pack (10)",
    price: 399,
    rating: 4.8,
    category: "social",
    tags: ["Editable", "PSD"],
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80",
  },
];

function CategoryPills({ active, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge
        onClick={() => onChange("all")}
        variant={active === "all" ? "default" : "outline"}
        className="cursor-pointer px-3 py-1 rounded-2xl"
      >
        All
      </Badge>
      {CATEGORIES.map((c) => (
        <Badge
          key={c.id}
          onClick={() => onChange(c.id)}
          variant={active === c.id ? "default" : "outline"}
          className="cursor-pointer px-3 py-1 rounded-2xl"
        >
          {c.label}
        </Badge>
      ))}
    </div>
  );
}

function ProductCard({ p }) {
  const handleWhatsApp = () => {
    window.open(
      `${STORE.whatsapp}&text=${encodeURIComponent(
        `Namaste! Ma ${p.title} order garna chahanchu. Product ID: ${p.id}.`
      )}`,
      "_blank"
    );
  };

  const handleMessenger = () => {
    window.open(STORE.messenger, "_blank");
  };

  return (
    <Card className="overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition">
      <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
        {p.img ? (
          <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <ImageIcon className="w-10 h-10" />
          </div>
        )}
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg leading-tight">{p.title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1 text-sm">
            <Star className="w-4 h-4" /> {p.rating}
          </div>
          <div className="text-sm text-muted-foreground">Rs. {p.price}</div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {p.tags.map((t) => (
            <Badge key={t} variant="outline" className="rounded-xl">
              {t}
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Button onClick={handleWhatsApp} className="flex-1 rounded-2xl">
            <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp Order
          </Button>
          <Button variant="secondary" onClick={handleMessenger} className="rounded-2xl">
            <Facebook className="w-4 h-4 mr-2" /> Messenger
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function App() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat = cat === "all" || p.category === cat;
      const matchesQ = !q || p.title.toLowerCase().includes(q.toLowerCase());
      return matchesCat && matchesQ;
    });
  }, [q, cat]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/80 border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gray-900 text-white grid place-items-center font-semibold">GS</div>
            <div>
              <div className="font-semibold text-lg leading-none">{STORE.name}</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <BadgeCheck className="w-3 h-3" /> Trusted Local Designer
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search designs, e.g., Visiting Card"
              className="w-80 rounded-2xl"
            />
            <Button className="rounded-2xl">
              <Search className="w-4 h-4 mr-2" /> Search
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="secondary" className="rounded-2xl" onClick={() => window.open(STORE.whatsapp, "_blank")}>WhatsApp</Button>
            <Button variant="outline" className="rounded-2xl" onClick={() => window.open(STORE.messenger, "_blank")}>Messenger</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-5xl font-extrabold tracking-tight"
            >
              Premium graphics for your brand — fast & affordable.
            </motion.h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground">
              Nepali & English designs for business and personal use. Ready-to-print files, custom edits, and instant chat ordering.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button className="rounded-2xl">
                <ShoppingCart className="w-4 h-4 mr-2" /> Browse Products
              </Button>
              <Button variant="outline" className="rounded-2xl" onClick={() => window.open(`tel:${STORE.phone}`)}>
                <Phone className="w-4 h-4 mr-2" /> Call Us
              </Button>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-md">
            <img src={STORE.heroImage} alt="Hero" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Category & Filters */}
      <section className="border-t">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground"><Filter className="w-4 h-4"/> Filter by:</div>
          <CategoryPills active={cat} onChange={setCat} />
          <div className="md:hidden">
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search designs"
              className="rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <ProductCard p={p} />
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center text-muted-foreground py-16">
              No items found. Try another keyword or category.
            </div>
          )}
        </div>
      </main>

      {/* Info Strip */}
      <section className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Fast Turnaround</CardTitle>
            </CardHeader>
            <CardContent>
              Most orders ready within 24–48 hours with print-ready files.
            </CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Custom Revisions</CardTitle>
            </CardHeader>
            <CardContent>
              Unlimited minor edits on all digital designs for 7 days.
            </CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Local Support</CardTitle>
            </CardHeader>
            <CardContent>
              Chat in Nepali or English via WhatsApp or Messenger anytime.
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-100 mt-8">
        <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-xl font-bold">{STORE.name}</div>
            <p className="text-sm text-gray-300 mt-2">{STORE.tagline}</p>
          </div>
          <div>
            <div className="font-semibold mb-2">Contact</div>
            <ul className="space-y-1 text-sm text-gray-300">
              <li>Phone: {STORE.phone}</li>
              <li>Email: {STORE.email}</li>
              <li>Address: {STORE.address}</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Quick Links</div>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><a className="hover:underline" href="#">Pricing</a></li>
              <li><a className="hover:underline" href="#">FAQs</a></li>
              <li><a className="hover:underline" href="#">Terms</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">Chat</div>
            <div className="flex gap-2">
              <Button size="sm" className="rounded-2xl" onClick={() => window.open(STORE.whatsapp, "_blank")}>
                <MessageCircle className="w-4 h-4 mr-2"/> WhatsApp
              </Button>
              <Button size="sm" variant="secondary" className="rounded-2xl" onClick={() => window.open(STORE.messenger, "_blank")}>
                <Facebook className="w-4 h-4 mr-2"/> Messenger
              </Button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} {STORE.name}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
