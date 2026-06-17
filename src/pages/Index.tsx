import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProfileSidebar from "@/components/ProfileSidebar";
import Navbar, { navItems } from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import CertificatesSection from "@/components/CertificatesSection";
import {
  ProjectsSection,
  ExperienceSection,
  ContactSection,
} from "@/components/ContentSections";

/* ───── Map section IDs to components ───── */
const sectionMap: Record<string, React.FC> = {
  about: AboutSection,
  projects: ProjectsSection,
  experience: ExperienceSection,
  certificates: CertificatesSection,
  contact: ContactSection,
};

/* ───── Slide transition variants ───── */
const variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.96,
  }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({
    x: dir < 0 ? 300 : -300,
    opacity: 0,
    scale: 0.96,
  }),
};

const Index = () => {
  const [activeId, setActiveId] = useState("about");
  const [direction, setDirection] = useState(0);

  const handleNavigate = useCallback(
    (id: string) => {
      const currentIdx = navItems.findIndex((n) => n.id === activeId);
      const nextIdx = navItems.findIndex((n) => n.id === id);
      setDirection(nextIdx > currentIdx ? 1 : -1);
      setActiveId(id);
    },
    [activeId]
  );

  const ActiveComponent = sectionMap[activeId] || AboutSection;

  return (
    <div className="gradient-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* ── Fixed profile sidebar ── */}
          <div className="w-full lg:w-80 shrink-0">
            <ProfileSidebar />
          </div>

          {/* ── Dynamic content area ── */}
          <div className="flex-1 min-w-0 overflow-hidden">
            <Navbar active={activeId} onNavigate={handleNavigate} />

            <div className="relative min-h-[60vh]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeId}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.25 },
                    scale: { duration: 0.25 },
                  }}
                >
                  <ActiveComponent />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
