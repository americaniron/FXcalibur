import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  Film,
  Sparkles,
  Music,
  Users,
  Briefcase,
  Crown,
  Handshake,
  ChevronDown,
  Star,
  Zap,
  Globe,
  Camera,
  Mic2,
  Monitor,
  PartyPopper,
  Building2,
  Heart,
  Trophy,
  ArrowRight,
  Menu,
  X,
  Send,
  Check,
} from "lucide-react";

const NAV_ITEMS = ["About Us", "Services", "Events", "Memberships", "Team", "Contact"];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase().replace(/\s/g, "-"));
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          <button onClick={() => scrollTo("hero")} className="flex items-center gap-2" data-testid="link-home">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm font-serif">FX</span>
            </div>
            <span className="font-serif font-bold text-lg tracking-wide hidden sm:inline">FXcalibur</span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover-elevate active-elevate-2 rounded-md"
                data-testid={`link-nav-${item.toLowerCase().replace(/\s/g, "-")}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button size="sm" onClick={() => scrollTo("Contact")} data-testid="button-get-started">
              Get Started
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className="block w-full text-left px-3 py-2.5 text-sm font-medium text-muted-foreground hover-elevate active-elevate-2 rounded-md"
                  data-testid={`link-mobile-nav-${item.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-hero">
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="/images/hero-bg.png"
          data-testid="video-hero-bg"
        >
          <source src="/images/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Badge variant="outline" className="mb-6 border-primary/40 text-primary px-4 py-1.5">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            Cinematic Live Experiences
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-4"
          data-testid="text-hero-title"
        >
          <span className="text-primary">FXcalibur</span>{" "}
          <span className="text-foreground">Productions</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-[0.15em] uppercase text-foreground/80 mb-6"
          data-testid="text-tagline"
        >
          We Are Your Global Orchestrator
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Fusing Hollywood-grade production with advanced technology and storytelling
          to build unforgettable cinematic live experiences worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" onClick={() => scrollTo("services")} data-testid="button-explore-services">
            Explore Our Services
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button size="lg" variant="outline" onClick={() => scrollTo("contact")} data-testid="button-contact-us">
            Contact Us
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-primary/60 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}

const FUSE_ELEMENTS = [
  { icon: Film, label: "Film-Level Storytelling" },
  { icon: Camera, label: "Hollywood-Grade Production" },
  { icon: Monitor, label: "Advanced CGI & Animation" },
  { icon: Zap, label: "Special Effects & Spectacle Design" },
  { icon: Star, label: "Immersive Stage Environments" },
  { icon: Users, label: "Top Celebrity Appearances" },
  { icon: Trophy, label: "Elite Sports Talent" },
  { icon: Music, label: "World-Class Music & Sound" },
];

function AboutSection() {
  return (
    <section id="about-us" className="py-24 sm:py-32 relative" data-testid="section-about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">About Us</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6" data-testid="text-about-title">
            Building Cinematic <span className="text-primary">Live Experiences</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            FXcalibur Productions is your global orchestrator, fusing the finest elements of
            entertainment, technology, and production artistry to create events that
            leave audiences breathless.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {FUSE_ELEMENTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Card className="p-5 sm:p-6 text-center group hover-elevate cursor-default h-full">
                <div className="w-12 h-12 mx-auto mb-4 rounded-md bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-medium leading-snug" data-testid={`text-fuse-${idx}`}>{item.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICE_CATEGORIES = [
  {
    title: "Event Production & Creative Direction",
    icon: Film,
    items: ["Produce or Co-Produce Event", "Creative Direction & Event Strategy", "Venue Sourcing & Global Logistics"],
  },
  {
    title: "Production & Technology",
    icon: Monitor,
    items: ["Film-Level Storytelling", "Hollywood-Grade Production", "Advanced CGI & Animation", "Special Effects & Spectacle Design", "Technology, Animation, CGI & Special FX"],
  },
  {
    title: "Content & Sound",
    icon: Music,
    items: ["High-End Video & Content Creation", "Sound Engineering & Original Music Production"],
  },
  {
    title: "Talent & Celebrity Management",
    icon: Star,
    items: ["Talent & Celebrity Management", "Entertainment & Speakers", "Celebrities", "Sports Athletes"],
  },
  {
    title: "Consulting & Advisory",
    icon: Briefcase,
    items: ["Capital & Corporate", "Advisory"],
  },
  {
    title: "VIP & Concierge Services",
    icon: Crown,
    items: ["Personal Planning", "Dedicated Concierge"],
  },
  {
    title: "Sponsorship & Partnerships",
    icon: Handshake,
    items: ["Sponsorship & Partnerships"],
  },
];

function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32 relative" data-testid="section-services">
      <div className="absolute inset-0 opacity-20">
        <img src="/images/services-bg.png" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Our Services</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6" data-testid="text-services-title">
            Full-Spectrum <span className="text-primary">Production Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            From creative direction to VIP concierge, we offer everything
            needed to bring extraordinary events to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Card className="p-6 h-full hover-elevate">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <cat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm leading-tight" data-testid={`text-service-title-${idx}`}>{cat.title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const EVENT_TABS = [
  {
    value: "everyone",
    label: "For Everyone",
    icon: PartyPopper,
    events: [
      "Bromance Nights & Weekends",
      "Womance Nights & Weekends",
      "Cottage Getaways",
      "Bachelor & Bachelorette Weekends",
      "Pre-Events & After Parties",
      "Consumer Shows",
      "Theme Parties",
      "Gala Events",
      "Activity Events",
    ],
  },
  {
    value: "corporate",
    label: "Corporate",
    icon: Building2,
    events: [
      "Corporate Event Planning",
      "Corporate Retreats",
      "Film & Music Events",
      "New Product Launches",
      "Team Building Activities",
    ],
  },
  {
    value: "affiliate",
    label: "Affiliate Partners",
    icon: Heart,
    events: [
      "Charitable Event Planning",
      "Seminars",
      "Business Networking",
      "MMA Events",
    ],
  },
];

function EventsSection() {
  return (
    <section id="events" className="py-24 sm:py-32 relative" data-testid="section-events">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Events</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6" data-testid="text-events-title">
            Events for <span className="text-primary">Every Audience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Whether it's a personal celebration or a major corporate launch,
            we craft each event with cinematic precision.
          </p>
        </motion.div>

        <Tabs defaultValue="everyone" className="w-full">
          <TabsList className="flex flex-wrap justify-center gap-2 mb-10 bg-transparent h-auto">
            {EVENT_TABS.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-5 py-2.5 gap-2"
                data-testid={`tab-events-${tab.value}`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {EVENT_TABS.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {tab.events.map((event, idx) => (
                  <Card key={event} className="p-5 hover-elevate group cursor-default">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium text-sm" data-testid={`text-event-${tab.value}-${idx}`}>{event}</span>
                    </div>
                  </Card>
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}

const MEMBERSHIP_TIERS = [
  {
    name: "Vendor Portal",
    description: "For vendors seeking partnership opportunities with FXcalibur Productions",
    features: [
      "Submit your vendor application form",
      "Get assessed for vendor list placement",
      "Access to FXcalibur job opportunities",
      "Commission-based partnership model",
    ],
    cta: "Apply as Vendor",
    highlight: false,
  },
  {
    name: "Celebrity & Talent Portal",
    description: "For celebrities, athletes, and musicians looking for exclusive event opportunities",
    features: [
      "Celebrity & talent registration",
      "Event appearance opportunities",
      "Personal brand integration",
      "Exclusive partnership access",
    ],
    cta: "Register as Talent",
    highlight: true,
  },
  {
    name: "VIP Portal",
    description: "For VIP members seeking curated, exclusive experiences and concierge services",
    features: [
      "Personal planning services",
      "Dedicated concierge support",
      "Priority event access",
      "Bespoke experience curation",
    ],
    cta: "Join VIP",
    highlight: false,
  },
];

function MembershipsSection() {
  return (
    <section id="memberships" className="py-24 sm:py-32 relative" data-testid="section-memberships">
      <div className="absolute inset-0 opacity-15">
        <img src="/images/events-bg.png" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Portals & Memberships</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6" data-testid="text-memberships-title">
            Join the <span className="text-primary">FXcalibur Network</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Three exclusive portals designed for vendors, celebrities & talent, and VIP members.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {MEMBERSHIP_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card
                className={`p-6 h-full flex flex-col hover-elevate ${
                  tier.highlight ? "border-primary/40 ring-1 ring-primary/20" : ""
                }`}
              >
                {tier.highlight && (
                  <Badge className="self-start mb-4">Most Popular</Badge>
                )}
                <h3 className="font-serif text-xl font-bold mb-2" data-testid={`text-membership-${idx}`}>{tier.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{tier.description}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.highlight ? "default" : "outline"}
                  className="w-full"
                  data-testid={`button-membership-${idx}`}
                >
                  {tier.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const TEAM_MEMBERS = [
  {
    name: "Creative Director",
    role: "Creative Direction & Event Strategy",
    initial: "CD",
  },
  {
    name: "Technical Producer",
    role: "Production & Technology Lead",
    initial: "TP",
  },
  {
    name: "Sound Engineer",
    role: "Sound Engineering & Music Production",
    initial: "SE",
  },
  {
    name: "Talent Manager",
    role: "Celebrity & Talent Relations",
    initial: "TM",
  },
];

function TeamSection() {
  return (
    <section id="team" className="py-24 sm:py-32" data-testid="section-team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Our Team</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6" data-testid="text-team-title">
            The <span className="text-primary">Creative Minds</span> Behind the Magic
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Our team of industry veterans brings decades of combined experience
            in production, entertainment, and event management.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="p-6 text-center hover-elevate">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-serif font-bold text-xl">{member.initial}</span>
                </div>
                <h3 className="font-semibold mb-1" data-testid={`text-team-member-${idx}`}>{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formType, setFormType] = useState("general");
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [talentCategory, setTalentCategory] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (data: Record<string, string | null>) => {
      const res = await apiRequest("POST", "/api/inquiries", data);
      return res.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      setFirstName(""); setLastName(""); setEmail(""); setCompany(""); setTalentCategory(""); setMessage("");
      setTimeout(() => setSubmitted(false), 4000);
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to send message. Please try again.", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !message) {
      toast({ title: "Missing Fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    mutation.mutate({
      type: formType,
      firstName, lastName, email, message,
      company: company || null,
      talentCategory: talentCategory || null,
    });
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative" data-testid="section-contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">Contact</Badge>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6" data-testid="text-contact-title">
            Let's Create Something <span className="text-primary">Extraordinary</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Ready to bring your vision to life? Reach out and let's start orchestrating
            your next unforgettable experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Check className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2" data-testid="text-form-success">Message Sent!</h3>
                <p className="text-muted-foreground">We'll be in touch shortly to discuss your vision.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="inquiry-type" className="text-sm font-medium mb-1.5 block">Inquiry Type</label>
                  <Select value={formType} onValueChange={setFormType}>
                    <SelectTrigger id="inquiry-type" data-testid="select-inquiry-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general" data-testid="select-item-general">General Inquiry</SelectItem>
                      <SelectItem value="vendor" data-testid="select-item-vendor">Vendor Application</SelectItem>
                      <SelectItem value="talent" data-testid="select-item-talent">Celebrity / Talent Registration</SelectItem>
                      <SelectItem value="vip" data-testid="select-item-vip">VIP Membership</SelectItem>
                      <SelectItem value="corporate" data-testid="select-item-corporate">Corporate Event</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="first-name" className="text-sm font-medium mb-1.5 block">First Name</label>
                    <Input id="first-name" placeholder="Your first name" value={firstName} onChange={(e) => setFirstName(e.target.value)} data-testid="input-first-name" />
                  </div>
                  <div>
                    <label htmlFor="last-name" className="text-sm font-medium mb-1.5 block">Last Name</label>
                    <Input id="last-name" placeholder="Your last name" value={lastName} onChange={(e) => setLastName(e.target.value)} data-testid="input-last-name" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="text-sm font-medium mb-1.5 block">Email</label>
                  <Input id="email" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="input-email" />
                </div>

                {formType === "vendor" && (
                  <div>
                    <label htmlFor="company" className="text-sm font-medium mb-1.5 block">Company / Business Name</label>
                    <Input id="company" placeholder="Your company name" value={company} onChange={(e) => setCompany(e.target.value)} data-testid="input-company" />
                  </div>
                )}

                {formType === "talent" && (
                  <div>
                    <label htmlFor="talent-category" className="text-sm font-medium mb-1.5 block">Talent Category</label>
                    <Select value={talentCategory} onValueChange={setTalentCategory}>
                      <SelectTrigger id="talent-category" data-testid="select-talent-category">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="celebrity" data-testid="select-item-celebrity">Celebrity</SelectItem>
                        <SelectItem value="athlete" data-testid="select-item-athlete">Sports Athlete</SelectItem>
                        <SelectItem value="musician" data-testid="select-item-musician">Musician</SelectItem>
                        <SelectItem value="speaker" data-testid="select-item-speaker">Speaker / Entertainer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div>
                  <label htmlFor="message" className="text-sm font-medium mb-1.5 block">Message</label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your vision..."
                    className="min-h-[120px] resize-none"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    data-testid="input-message"
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={mutation.isPending} data-testid="button-submit-contact">
                  <Send className="w-4 h-4 mr-2" />
                  {mutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50 py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm font-serif">FX</span>
              </div>
              <span className="font-serif font-bold text-lg">FXcalibur</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your global orchestrator for cinematic live experiences.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Event Production</li>
              <li>Production & Technology</li>
              <li>Content & Sound</li>
              <li>Talent Management</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Events</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>For Everyone</li>
              <li>Corporate</li>
              <li>Affiliate Partners</li>
              <li>VIP Experiences</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Portals</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Vendor Portal</li>
              <li>Celebrity & Talent Portal</li>
              <li>VIP Portal</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            FXcalibur Productions. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs text-muted-foreground">Global Event Production</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <EventsSection />
      <MembershipsSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
