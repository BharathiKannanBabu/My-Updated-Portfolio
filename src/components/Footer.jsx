import { ArrowUp } from "lucide-react";

/**
 * Minimal Liquid Glass footer with copyright and back-to-top action.
 */
const Footer = () => {
  return (
    <footer className="relative z-10 px-4 pb-8 pt-4">
      <div className="container mx-auto max-w-6xl">
        <div className="liquid-glass rounded-3xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-semibold text-heading">
              Bharathi Kannan
            </span>
            . All rights reserved.
          </p>

          <a
            href="#hero"
            aria-label="Back to top"
            title="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full liquid-glass-pill text-primary hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
