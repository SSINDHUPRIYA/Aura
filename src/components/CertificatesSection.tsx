import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

/* ─── Certificate data — edit this list to update the section ─── */
const certificates = [
  {
    title: "PowerBI Internship",
    org: "Your Organization",
    year: "2024",
    desc: "Completed Power BI internship focused on Business Applications and Emerging Technologies.",
    image: "/PowerBI%20Intern.png",
    link: "/certificate/PowerBI%20Intern.pdf",
  },
  {
    title: "Python Internship",
    org: "Your Organization",
    year: "2024",
    desc: "Completed Python Programming internship demonstrating problem solving and practical development skills.",
    image: "/Python%20Intern.png",
    link: "/certificate/Python%20Intern.pdf",
  },
  {
    title: "Data Science Certificate",
    org: "Your Organization",
    year: "2024",
    desc: "Completed specialization in Data Science, Machine Learning and Artificial Intelligence.",
    image: "/DS%20CERTIFICATE%20OF%20COMPLETION.png",
    link: "/certificate/DS%20Certificate%20of%20Completion.pdf",
  },
  {
    title: "SAWIT.AI Learnathon",
    org: "GUVI & HCLTech",
    year: "2024",
    desc: "Certificate of achievement for successful completion of SAWIT.AI Learnathon Program focused on Generative AI fundamentals.",
    image: "/certificate/SAWIT.AI%20Learnathon.jpeg",
    link: "/certificate/SAWIT.AI%20Learnathon.jpeg",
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

const CertificatesSection = () => (
  <div>
    {/* Section heading */}
    <h2 className="section-heading">Certificates</h2>
    <div className="section-divider" />

    {/* ── Certificate grid ── */}
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {certificates.map((c, i) => (
        <motion.div
          key={c.title}
          custom={i}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          whileHover={{ y: -6, transition: { duration: 0.2 } }}
          className="glass-card overflow-hidden group flex flex-col"
        >
          {/* Thumbnail */}
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={c.image}
              alt={c.title}
              loading="lazy"
              width={800}
              height={576}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Card body */}
          <div className="p-5 flex flex-col flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-primary shrink-0" />
              <span className="text-xs text-primary font-medium">
                {c.org} · {c.year}
              </span>
            </div>
            <h3 className="font-heading text-base font-semibold text-foreground leading-snug mb-2">
              {c.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
              {c.desc}
            </p>

            {/* View certificate link (placeholder) */}
            <motion.a
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors mt-auto"
            >
              <ExternalLink className="w-4 h-4" /> View Certificate
            </motion.a>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export default CertificatesSection;