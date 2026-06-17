import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Award, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

/* ─── Certificate images ─── */
import certDataScience from "@/assets/cert-data-science.jpg";
import certDeepLearning from "@/assets/cert-deep-learning.jpg";
import certHackathon from "@/assets/cert-hackathon.jpg";

/* ─── Awards & Certificates data ─── */
const items = [
  {
    icon: Award,
    title: "Data Science Certification",
    org: "Coursera",
    year: "2025",
    desc: "Completed a comprehensive data science specialization covering ML, statistics, and Python.",
    image: certDataScience,
  },
  {
    icon: Award,
    title: "Deep Learning Specialization",
    org: "DeepLearning.AI",
    year: "2024",
    desc: "Five-course series on neural networks, CNNs, RNNs, and sequence models.",
    image: certDeepLearning,
  },
  {
    icon: Trophy,
    title: "Hackathon Winner",
    org: "TechFest 2024",
    year: "2024",
    desc: "Won first place for building an AI-powered plant disease detection system.",
    image: certHackathon,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const AwardsSection = () => {
  const [selectedCert, setSelectedCert] = useState<(typeof items)[0] | null>(null);

  return (
    <div>
      {/* Section title with accent */}
      <h2 className="section-heading">
        Awards <span className="text-primary">& Certificates</span>
      </h2>
      <div className="section-divider" />

      {/* ── Certificate card grid ── */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            onClick={() => setSelectedCert(item)}
            className="glass-card overflow-hidden cursor-pointer group"
            style={{
              boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            {/* Certificate image thumbnail */}
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                width={800}
                height={576}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Card info */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <item.icon className="w-4 h-4 text-primary shrink-0" />
                <span className="text-xs text-primary font-medium">{item.org} · {item.year}</span>
              </div>
              <h3 className="font-heading text-sm font-semibold text-foreground leading-snug">
                {item.title}
              </h3>
            </div>

            {/* Hover glow overlay */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ boxShadow: "inset 0 0 40px hsl(var(--primary) / 0.08), 0 0 30px hsl(var(--primary) / 0.1)" }}
            />
          </motion.div>
        ))}
      </div>

      {/* ── Certificate detail modal ── */}
      <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="max-w-2xl w-[95vw] bg-card border-border p-0 overflow-hidden">
          {selectedCert && (
            <div>
              {/* Full certificate image */}
              <div className="w-full">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="w-full h-auto"
                />
              </div>
              {/* Info */}
              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2">
                  <selectedCert.icon className="w-5 h-5 text-primary" />
                  <span className="text-sm text-primary font-medium">
                    {selectedCert.org} · {selectedCert.year}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground">{selectedCert.title}</h3>
                {selectedCert.desc && (
                  <p className="text-sm text-muted-foreground">{selectedCert.desc}</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AwardsSection;
