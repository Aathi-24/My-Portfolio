import { motion } from "framer-motion";
import { Github, Linkedin, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/Aathi-24/", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/aadithya-vettrivel", label: "LinkedIn" },
  { icon: Facebook, href: "https://www.facebook.com/share/1CeWGJo8Ma/", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/_aadithya_vettrivel?igsh=eDI3anBxdjloMThw", label: "Instagram" },
];

const Footer = () => {
  return (
    <footer className="relative py-12 px-4 md:px-8 border-t border-border/50">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />

      <div className="container-custom max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center"
              >
                <span className="font-display font-bold text-primary-foreground text-lg">AV</span>
              </motion.div>
              <span className="font-display font-semibold gradient-text text-sm">
                SOFTWARE ENGINEER
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              BE CSE student | Aspiring Software Developer | Skilled in Python, Java, C, SQL, DSA | Eager to Learn, Develop &amp; Contribute
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg bg-muted/50 hover:bg-primary/10 hover:border-primary/50 border border-border/50 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
