import { useState } from "react";
import { Briefcase, ExternalLink, Mail, Phone, Linkedin, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";

/* ─── Project images ─── */
import imgAtliqHospitality from "@/assets/project-atliq-hospitality.png";
import imgSQL from "@/assets/SQL.png";

/* ─────────── Shared animation helpers ─────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

/* ─────────── PROJECT DATA ─────────── */
const projects = [
  {
    title: "AtliQ Hospitality Dashboard",
    tag: "Power BI",
    domain: "Hospitality · Business Intelligence",
description:
  "End-to-end Power BI suite for AtliQ Grands: executive KPIs, property-level drilldowns, pricing vs. occupancy trends, platform mix, and weekend vs. weekday performance — with slicers for city, room class, month, and week.",
details:
  "AtliQ Hotels Revenue & Occupancy Analytics Dashboard Overview:\n\nDesigned and developed an end-to-end hospitality analytics solution for AtliQ Hotels, transforming raw booking and revenue data into an interactive Power BI dashboard that helps stakeholders make data-driven pricing and operational decisions.\n\nProblem Statement:\nAtliQ Hotels needed a centralized view of performance across multiple cities, properties, and booking platforms to identify revenue leakages and pricing opportunities.\n\nWhat I Did:\n- Cleaned and structured raw hotel booking data using SQL\n- Calculated key hospitality KPIs: RevPAR, ADR, DSRN, DBRN, Occupancy %, and Realisation %\n- Built an interactive Power BI dashboard with city, room class, and date filters\n- Created visual breakdowns by property, booking platform, and weekday/weekend performance\n\nKey Insights Delivered:\n- Identified top-performing properties by occupancy and rating\n- Revealed Business category drives 61.6% of total revenue\n- Found Direct Online & LogTrip platforms yield highest realisation %\n- Highlighted weekend vs weekday RevPAR gaps for pricing optimization",
    tags: ["Power BI", "DAX", "Hospitality KPIs", "Data Modeling"],
    github: "https://github.com/SSINDHUPRIYA/AtliQ-Hotels_PowerBI_Dashboard/tree/main",
    images: [imgAtliqHospitality],
    imageFit: "cover" as const,
  },
  {
   title: "Zepto Product Data Analysis",
    tag: "SQL",
    domain: "E-commerce · Data Analysis",
    description:
      "Analyzed a real-world e-commerce inventory dataset from Zepto using SQL, performing data cleaning and business-driven analysis on pricing, discounts, and stock availability.",
    details:
      "Zepto Product Data Analysis — SQL Project Overview:\n\nAnalyzed a real-world e-commerce inventory dataset from Zepto, sourced from Kaggle, containing product-level data on pricing, discounts, stock availability, and weight.\n\nWhat I Did:\n- Explored and cleaned raw data using ALTER TABLE, UPDATE, and DELETE\n- Wrote queries combining GROUP BY, HAVING, and aggregate functions\n- Used CASE WHEN to segment products into Low/Medium/Bulk weight tiers\n- Applied subqueries and multi-condition filtering for targeted insights\n\nKey Insights:\n- Identified top 10 best-value products by discounted price\n- Flagged high-MRP products that are out of stock, a potential revenue leakage signal\n- Found the top 5 categories with the highest average discount",
    tags: ["SQL", "MySQL", "Data Cleaning", "Business Analysis"],
    github: "https://github.com/SSINDHUPRIYA/Zepto_SQL_Data_Analysis",
    images: [imgSQL],
    imageFit: "cover" as const,
  },
];

/* ─── Image Carousel inside modal ─── */
const ImageCarousel = ({
  images,
  imageFit = "cover",
}: {
  images: string[];
  imageFit?: "cover" | "contain";
}) => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  const fitClass = imageFit === "contain" ? "object-contain" : "object-cover";

  return (
    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-muted">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt="Project screenshot"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
          className={`w-full h-full object-center ${fitClass}`}
          loading="lazy"
        />
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/70 backdrop-blur flex items-center justify-center hover:bg-background transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-foreground" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/70 backdrop-blur flex items-center justify-center hover:bg-background transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-foreground" />
          </button>
          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === current ? "bg-primary w-5" : "bg-foreground/40"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

/* ─────────── PROJECTS SECTION ─────────── */
const ProjectsSection = () => {
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);

  return (
    <div>
      <h2 className="section-heading">Projects</h2>
      <div className="section-divider" />

      {/* ── Project grid ── */}
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            whileHover={{
              scale: 1.03,
              rotateX: 2,
              rotateY: -2,
              transition: { duration: 0.3 },
            }}
            className="glass-card overflow-hidden cursor-pointer group card-3d"
          >
            {/* Thumbnail — image stays inside frame (no overflow / no zoom-outside on hover) */}
            <div
              className={`aspect-video overflow-hidden rounded-xl bg-muted flex items-center justify-center ${
                "imageFit" in p && p.imageFit === "contain" ? "p-4" : ""
              }`}
            >
              <img
                src={p.images[0]}
                alt={p.title}
                loading="lazy"
                width={800}
                height={512}
                className={
                  "imageFit" in p && p.imageFit === "contain"
                    ? "max-h-full max-w-full object-contain object-center"
                    : "min-h-full min-w-full object-cover group-hover:scale-110 transition-transform duration-500"
                }
              />
            </div>

            {/* Card body */}
            <div className="p-5">
              <span className="text-xs px-2.5 py-1 rounded-full bg-primary/15 text-primary font-medium">
                {p.tag}
              </span>
              <h3 className="font-heading text-lg font-semibold text-foreground mt-3 mb-1">{p.title}</h3>
              <p className="text-xs text-muted-foreground mb-4">{p.domain}</p>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3 overflow-hidden">{p.description}</p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(p)}
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> View Project
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Project detail modal ── */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] overflow-y-auto bg-card border-border p-0">
          {selected && (
            <div>
              {/* Header */}
              <div className="flex items-center justify-between p-6 pb-0">
                <h2 className="font-heading text-2xl font-bold text-foreground">{selected.title}</h2>
              </div>

              {/* Body — two-column on desktop */}
              <div className="p-6 grid gap-6 lg:grid-cols-2">
                {/* Left: info */}
                <div className="space-y-4">
                  <span className="text-xs px-3 py-1 rounded-full bg-primary/15 text-primary font-medium">
                    {selected.tag}
                  </span>
                  <p className="text-sm text-muted-foreground font-medium">{selected.domain}</p>
                  <p className="text-sm text-secondary-foreground leading-relaxed">{selected.description}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selected.tags.map((t) => (
                      <span key={t} className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <motion.a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 mt-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold download-btn"
                  >
                    <Github className="w-4 h-4" /> View on GitHub
                  </motion.a>
                </div>

                {/* Right: carousel */}
                <ImageCarousel
                  images={selected.images}
                  imageFit={"imageFit" in selected && selected.imageFit === "contain" ? "contain" : "cover"}
                />
              </div>

              {/* Details section */}
              <div className="px-6 pb-6">
                <h3 className="font-heading text-lg font-semibold text-foreground mb-3">Project Details</h3>

                {(() => {
                  const parts = selected.details.split(/\n{2,}/);
                  const detailTitle = parts[0] ?? "";
                  const detailBody = parts.slice(1);

                  return (
                    <div>
                      <h4 className="font-heading text-sm font-semibold text-foreground mt-1">{detailTitle}</h4>
                      {detailBody.map((p, idx) => (
                        <p key={idx} className="text-sm text-muted-foreground leading-relaxed mt-2">
                          {p}
                        </p>
                      ))}
                    </div>
                  );
                })()}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

/* ─────────── EXPERIENCE ─────────── */
const ExperienceSection = () => (
  <div>
    <h2 className="section-heading">Experience</h2>
    <div className="section-divider" />
    <div className="space-y-6">
      {[
        {
          role: "Python Intern",
          company: "VaultofCode",
          period: "Sep 2024 – Oct 2024",
          desc: [
            "Developed an Inventory Management System using Python to manage and track product details efficiently.",
            "Implemented features to add new products, update existing records, and view inventory data using structured programming logic.",
            "Strengthened core Python concepts through hands-on project development and real-world problem solving.",
            "Gained practical experience in code organization, logic building, and structured project development.",
          ],
        },
        {
          role: "Power BI Intern",
          company: "Microsoft Elevate Internship Program",
          period: "Feb 2026 – Mar 2026",
          desc: [
            "Analyzed a sales dataset to identify revenue trends and business performance patterns.",
            "Cleaned and transformed raw data using Power Query to ensure accuracy and consistency.",
            "Built interactive dashboards showcasing key metrics including sales, profit, and performance trends.",
            "Created calculated measures using DAX to derive meaningful business insights from raw data.",
          ],
        },
      ].map((exp, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="glass-card p-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0 mt-1">
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-semibold text-foreground">{exp.role}</h3>
              <p className="text-sm text-primary mb-2">
                {exp.company} · {exp.period}
              </p>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                {exp.desc.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

/* ─────────── CONTACT ─────────── */
const contactCards = [
  { icon: Mail, title: "Mail Me", value: "sindhupriyas.mail@gmail.com", href: "mailto:sindhupriyas.mail@gmail.com" },
  { icon: Phone, title: "Call Me", value: "+91 9080966030", href: "tel:+919080966030" },
  { icon: Linkedin, title: "LinkedIn", value: "linkedin.com/in/sindhupriya", href: "https://www.linkedin.com/in/sindhupriyas/" },
  { icon: Github, title: "GitHub", value: "github.com/sindhupriya", href: "https://github.com/SSINDHUPRIYA" },
];

const ContactSection = () => (
  <div>
    <h2 className="section-heading">
      Let's <span className="text-primary">Connect</span>
    </h2>
    <div className="section-divider" />
    <p className="text-secondary-foreground leading-relaxed mb-8 max-w-2xl">
      I'm always open to discussing new projects, collaborations, or opportunities. Feel free to reach out through any of the channels below!
    </p>
    <div className="grid gap-4 sm:grid-cols-2">
      {contactCards.map((c, i) => (
        <motion.a
          key={c.title}
          href={c.href}
          target={c.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          custom={i}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="glass-card p-5 flex items-center gap-4 group cursor-pointer"
        >
          <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
            <c.icon className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground">{c.title}</p>
            <p className="text-xs text-muted-foreground truncate">{c.value}</p>
          </div>
        </motion.a>
      ))}
    </div>
  </div>
);

export { ProjectsSection, ExperienceSection, ContactSection };
