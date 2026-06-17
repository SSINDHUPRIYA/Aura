import { Mail, Linkedin, Github, Download } from "lucide-react";
import { motion } from "framer-motion";
import profilePhoto from "@/assets/profile-photo.jpeg";

const ProfileSidebar = () => {
  return (
    <aside className="glass-card p-8 flex flex-col items-center text-center sticky top-8 self-start">
      {/* Profile Photo */}
      <div className="w-34 h-34 rounded-full overflow-hidden border-2 border-glass-border mb-5">
        <img
          src={profilePhoto}
          alt="Aditi Patil"
          width={138}
          height={138}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name */}
      <h1 className="font-heading text-2xl font-bold text-foreground mb-2">S.Sindhupriya</h1>

      {/* Tagline */}
      <div className="glass-nav px-5 py-2 mb-6">
        <p className="text-sm font-medium text-secondary-foreground">
        Turning Data into Decisions | Data Analyst
        </p>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-border mb-6" />

      {/* Email */}
      <div className="flex items-center gap-3 mb-6 w-full px-2">
        <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center shrink-0">
          <Mail className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="text-left">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Email</p>
          <p className="text-sm text-foreground break-all">sindhupriyas.mail@gmail.com</p>
        </div>
      </div>

      {/* Social Icons – small & clean */}
      <div className="flex gap-3 mb-5">
        {[
          { icon: Linkedin, href: "https://www.linkedin.com/in/sindhupriyas/", label: "LinkedIn" },
          { icon: Github, href: "https://github.com/SSINDHUPRIYA", label: "GitHub" },
        ].map(({ icon: Icon, href, label }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center social-icon-hover transition-colors duration-300"
            aria-label={label}
          >
            <Icon className="w-4 h-4 text-muted-foreground" />
          </motion.a>
        ))}
      </div>

      {/* Resume: place your PDF at public/resume.pdf (served as /resume.pdf) */}
      <motion.a
        href="/resume.pdf"
        download="S.Sindhupriya-Resume.pdf"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="download-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm transition-all duration-300 w-full justify-center"
      >
        <Download className="w-4 h-4" />
        Download Resume
      </motion.a>
    </aside>
  );
};

export default ProfileSidebar;
