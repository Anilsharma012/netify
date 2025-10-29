import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  BadgeCheck,
  Code2,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Star,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Index() {
  const [imgError, setImgError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMsg("");
    setLoading(true);
    try {
      const text = `Name: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nMessage: ${form.message}`;
      const waUrl = `https://wa.me/918307783928?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank");

      const res = await fetch(
        "https://formsubmit.co/ajax/manjeetsingh53000@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Name: form.fullName,
            Email: form.email,
            Phone: form.phone,
            Message: form.message,
            _subject: "New enquiry from portfolio",
            _captcha: "false",
          }),
        },
      );

      if (!res.ok) throw new Error("Email failed");

      setSuccessMsg("Thanks for contacting, I will get back to you soon!");
      toast.success("Enquiry sent successfully");
      setForm({ fullName: "", email: "", phone: "", message: "" });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Next.js",
    "Tailwind",
    "Node.js",
    "MongoDB",
  ];

  const projects = [
    {
      title: "JMDIL",
      url: "https://jmdil.in/",
      image: "https://www.google.com/s2/favicons?domain=jmdil.in&sz=128",
    },
    {
      title: "Vikson International Medisys",
      url: "https://viksoninternationalmedisys.com/",
      image:
        "https://www.google.com/s2/favicons?domain=viksoninternationalmedisys.com&sz=128",
    },
    {
      title: "Tathagat",
      url: "https://tathagat.satyaka.in/",
      image: "https://www.google.com/s2/favicons?domain=satyaka.in&sz=128",
    },

    {
      title: "The Warehouse Gym",
      url: "https://thewarehousegym.in/",
      image:
        "https://www.google.com/s2/favicons?domain=thewarehousegym.in&sz=128",
    },
    {
      title: "PCube Fitness",
      url: "https://pcubefitness.com/",
      image:
        "https://www.google.com/s2/favicons?domain=pcubefitness.com&sz=128",
    },
    {
      title: "Haryana Technical",
      url: "https://haryanatechnical.com/",
      image:
        "https://www.google.com/s2/favicons?domain=haryanatechnical.com&sz=128",
    },
    { title: "DEF Clinic", url: "https://defclinic.org/", image: "" },
    {
      title: "Park Queen Hotels",
      url: "https://www.parkqueenhotels.com/",
      image:
        "https://www.google.com/s2/favicons?domain=parkqueenhotels.com&sz=128",
    },
    {
      title: "OYO Rooms 44050",
      url: "https://www.oyorooms.com/44050/",
      image: "https://www.google.com/s2/favicons?domain=oyorooms.com&sz=128",
    },
    {
      title: "Rohit Steels",
      url: "https://www.rohitsteels.com/",
      image: "https://www.google.com/s2/favicons?domain=rohitsteels.com&sz=128",
    },
  ];

  const services = [
    { name: "Website Design", icon: Globe2 },
    { name: "Business Websites", icon: Code2 },
    { name: "E-commerce Sites", icon: Wrench },
    { name: "Admin Panels", icon: Wrench },
    { name: "SEO Optimization", icon: BadgeCheck },
  ];

  const testimonials = [
    {
      name: "Amit Kumar",
      text: "Professional and reliable. Delivered a fast, SEO-friendly website that boosted our leads.",
    },
    {
      name: "Priya Sharma",
      text: "Great attention to detail and excellent communication. Highly recommend for React/Next.js projects.",
    },
    {
      name: "Rohit Verma",
      text: "Understood our requirements perfectly and built a modern, responsive site on time.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-white to-blue-50">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_50%_-10%,hsl(var(--ring)/0.15),transparent)]" />
        <div className="container grid items-center gap-10 py-20 md:grid-cols-2 md:py-28">
          <div className="order-2 text-center md:order-1 md:text-left">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--primary-2))] bg-clip-text text-transparent">
                Manjeet Singh
              </span>
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Web Developer | React & Next.js Expert
            </p>
            <p className="mt-6 text-muted-foreground">
              I build fast, modern websites and apps with clean code and
              scalable architecture.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
              <a href="/#contact">
                <Button size="lg" variant="brand">
                  Hire Me
                </Button>
              </a>
              <a
                className="text-sm text-muted-foreground underline-offset-4 hover:underline"
                href="/#projects"
              >
                See Projects
              </a>
            </div>
          </div>

          <div className="order-1 flex items-center justify-center md:order-2">
            {imgError ? (
              <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-4xl font-bold text-white shadow-xl ring-8 ring-blue-100 md:h-56 md:w-56">
                M
              </div>
            ) : (
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fa6335e77cbe849f8898e4909a15109b4%2Feec3db8bb93742bf92fbeb395007af26?format=webp&width=800"
                alt="Manjeet Singh profile photo"
                className="h-40 w-40 rounded-full object-cover shadow-xl ring-8 ring-primary/20 md:h-56 md:w-56"
                onError={() => setImgError(true)}
              />
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-3 md:gap-10">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight">About Me</h2>
            <p className="mt-4 text-muted-foreground">
              I am a frontend-focused full-stack developer from Rohtak,
              specializing in React and Next.js. I craft performant, responsive,
              and SEO-optimized websites with Tailwind, Node.js, and MongoDB.
            </p>
          </div>
          <div className="space-y-3 rounded-lg border bg-card p-6">
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Rohtak</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-primary" />
              <a
                href="mailto:manjeetsingh53000@gmail.com"
                className="underline-offset-4 hover:underline"
              >
                manjeetsingh53000@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="container py-16 md:py-24">
        <h2 className="text-2xl font-bold tracking-tight">Skills</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {skills.map((s) => (
            <span
              key={s}
              className="rounded-full border bg-white px-4 py-2 text-sm shadow-sm transition hover:shadow"
            >
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="container py-16 md:py-24">
        <h2 className="text-2xl font-bold tracking-tight">Projects</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <a
              key={p.url}
              href={p.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group rounded-xl border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`flex items-center ${p.image ? "gap-4" : "gap-0"}`}
              >
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-12 w-12 rounded-lg border object-cover"
                  />
                ) : null}
                <div>
                  <h3 className="font-semibold group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground break-all">
                    {p.url}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container py-16 md:py-24">
        <h2 className="text-2xl font-bold tracking-tight">Services</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.name}
              className="rounded-xl border bg-card p-6 shadow-sm"
            >
              <s.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                High-quality, responsive and scalable solutions tailored to your
                business.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="container py-16 md:py-24">
        <h2 className="text-2xl font-bold tracking-tight">Testimonials</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-xl border bg-card p-6 shadow-sm"
            >
              <div
                className="flex items-center gap-1 text-yellow-500"
                aria-label="5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="mt-3 text-sm text-muted-foreground">“{t.text}”</p>
              <p className="mt-4 font-medium">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact + Enquiry Form */}
      <section id="contact" className="relative py-16 md:py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_50%_120%,hsl(var(--ring)/0.15),transparent)]" />
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Contact</h2>
              <p className="mt-4 text-muted-foreground">
                Let’s build something great together. I’m available on phone,
                WhatsApp, and email.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-6 space-y-4 rounded-xl border bg-card p-6 shadow-sm"
              >
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    type="text"
                    name="fullName"
                    placeholder="Manjeet Singh"
                    required
                    value={form.fullName}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="manjeetsingh53000@gmail.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="+91 8307783928"
                    required
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message here..."
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  variant="brand"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Message"}
                </Button>
                {successMsg && (
                  <p className="text-sm text-green-600">{successMsg}</p>
                )}
              </form>
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <h3 className="font-semibold">Links</h3>
              <div className="mt-4 grid gap-3">
                <a
                  className="text-sm text-muted-foreground underline-offset-4 hover:underline"
                  href="https://www.linkedin.com/in/manjeet-singh-974246306"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  LinkedIn
                </a>
                <a
                  className="text-sm text-muted-foreground underline-offset-4 hover:underline"
                  href="https://www.instagram.com/coderx27/?utm_source=qr&igsh=MTkyYWl3aTBqMnljaA%3D%3D#"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Instagram
                </a>
                <a
                  className="text-sm text-muted-foreground underline-offset-4 hover:underline"
                  href="https://github.com/Manjeetsingh53000"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
