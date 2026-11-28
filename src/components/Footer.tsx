import { Link } from "react-router-dom";
import logo from "@/assets/kilninit-mark.png";
import { useT } from "@/i18n";

const Footer = () => {
  const t = useT();
  return (
  <footer className="border-t border-border bg-muted/50 py-10">
    <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <p className="flex items-center gap-2 font-display text-base text-foreground">
        <img src={logo} alt="" width={28} height={28} className="size-7" />
        Kilnin' It with Chloe
      </p>
      <nav className="flex gap-6">
        <Link to="/" className="hover:text-foreground transition-colors">{t.nav.gallery}</Link>
        <Link to="/about" className="hover:text-foreground transition-colors">{t.nav.about}</Link>
        <Link to="/contact" className="hover:text-foreground transition-colors">{t.nav.contact}</Link>
        <Link to="/privacy" className="hover:text-foreground transition-colors">{t.nav.privacy}</Link>
      </nav>
      <div className="flex items-center gap-4">
        <a
          href="https://instagram.com/kilninitwithchloe"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          Instagram
        </a>
        <span>© {new Date().getFullYear()} Kilnin' it with Chloe</span>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
