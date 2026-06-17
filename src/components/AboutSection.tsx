import { motion } from "framer-motion";
import { User, Code } from "lucide-react";
import powerBiLogoUrl from "@/assets/powerbi-logo.svg?url";
import sqlLogoUrl from "@/assets/SQL_LOGO.jpg?url";

type StatBadge = {
  count: number;
  titleLine: string;
  subtitleLine: string;
  imageSrc: string;
};

const stats: StatBadge[] = [
  {
    count: 1,
    titleLine: "PowerBI",
    subtitleLine: "Projects",
    imageSrc: powerBiLogoUrl,
  },
  {
    count: 1,
    titleLine: "SQL",
    subtitleLine: "Projects",
    imageSrc: sqlLogoUrl,
  },
];

const technicalSkillPills = [
  "Python",
  "SQL",
  "Power BI",
  "Excel",
  "Tableau",
  "Machine Learning",
  "Statistics",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

const AboutSection = () => (
  <div>
    <h2 className="section-heading">About Me</h2>
    <div className="section-divider" />

    {/* ─── Project counts by tool (logo + count + labels) ─── */}
    <div className="flex flex-wrap justify-center gap-4 mb-8">
      {stats.map((s, i) => (
        <motion.div
          key={`${s.titleLine}-${s.subtitleLine}`}
          custom={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="glass-card px-5 py-4 flex flex-row items-center gap-4 cursor-default group min-w-[240px]"
        >
          <div className="w-14 h-14 shrink-0 rounded-xl bg-background border border-border flex items-center justify-center overflow-hidden p-1.5 shadow-sm">
            <img
              src={s.imageSrc}
              alt={`${s.titleLine} logo`}
              className={`w-full h-full object-contain transform ${s.titleLine === "SQL" ? "scale-110" : ""}`}
            />
          </div>
          <div className="flex flex-col items-start text-left leading-tight min-w-0">
            <span className="font-heading text-3xl font-bold text-foreground tracking-tight">
              {s.count}
            </span>
            <span className="text-sm font-medium text-foreground">{s.titleLine}</span>
            <span className="text-sm text-muted-foreground">{s.subtitleLine}</span>
          </div>
        </motion.div>
      ))}
    </div>

    {/* ─── Intro Card ─── */}
    <motion.div
      custom={0}
      variants={fadeUp}
      initial="hidden"
      animate="show"
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="glass-card p-6 mb-6"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0 mt-1">
          <User className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold text-foreground mb-2">Introduction</h3>
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>
              Hi, I'm Sindhupriya, a data analyst passionate about turning raw data into clear insights
              that drive smarter business decisions. I bridge the gap between data and strategy, making
              sure the numbers always tell a meaningful story. With hands-on internship experience, I've
              worked across the full data workflow — from cleaning and structuring data to building
              dashboards and delivering reports that teams actually use.
            </p>
            <p>
              My core strengths include data cleaning, data analysis, SQL querying, dashboard development,
              and reporting, with a strong focus on accuracy and real-world impact. I work with Python,
              SQL, Excel, Power BI, and Tableau, with a solid understanding of statistics and machine
              learning. Check out my projects to see how I've used data to solve real problems and uncover
              valuable insights.
            </p>
          </div>
        </div>
      </div>
    </motion.div>

    {/* ─── Technical Skills Card ─── */}
    <motion.div
      custom={1}
      variants={fadeUp}
      initial="hidden"
      animate="show"
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="glass-card p-6"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0 mt-1">
          <Code className="w-5 h-5 text-primary" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Technical Skills</h3>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {technicalSkillPills.map((label) => (
              <span
                key={label}
                className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-900 tracking-tight shadow-sm ring-1 ring-black/5 dark:ring-white/10"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  </div>
);

export default AboutSection;
