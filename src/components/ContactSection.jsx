import { useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "bbharathikannan2055@gmail.com",
    href: "mailto:bbharathikannan2055@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 93443 30425",
    href: "tel:+919344330425",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tambaram, Chennai - 600045",
    href: null,
  },
];

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/bharathi-kannan-b-121b45249/",
    icon: Linkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/BharathiKannanBabu",
    icon: Github,
  },
  {
    name: "Email",
    href: "mailto:bbharathikannan2055@gmail.com",
    icon: Mail,
  },
];

/**
 * Apple Liquid Glass Contact section preserving Web3Forms integration with validation.
 */
const ContactSection = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = (values) => {
    const nextErrors = {};
    if (!values.name || values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email || !emailPattern.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.subject || values.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a brief subject.";
    }
    if (!values.message || values.message.trim().length < 10) {
      nextErrors.message = "Message should be at least 10 characters long.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const object = Object.fromEntries(formData);

    const validationErrors = validateForm(object);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the highlighted fields.", { duration: 3000 });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    formData.append("access_key", "7690341d-0d70-4b38-9865-607d502a9c0b");
    const payload = JSON.stringify(Object.fromEntries(formData));

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: payload,
      });

      const data = await res.json();

      if (data.success) {
        e.target.reset();
        toast.success("Message sent successfully!", { duration: 2500 });
        navigate("/success");
      } else {
        toast.error("Something went wrong. Please try again later.", {
          duration: 3000,
        });
      }
    } catch {
      toast.error("Network issue or API error. Please try again.", {
        duration: 3000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 relative z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="section-badge">Contact</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Get In <span className="liquid-text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto text-sm sm:text-base">
            Have a project in mind or want to collaborate? Feel free to reach
            out. I&apos;m always open to discussing new opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 text-left space-y-6">
              <h3 className="text-2xl font-bold text-foreground">
                Contact Information
              </h3>

              <div className="space-y-5">
                {contactDetails.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary border border-primary/20">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold text-foreground">
                          {item.label}
                        </h4>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors break-all"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-border/60">
                <h4 className="text-sm font-semibold text-foreground mb-4">
                  Connect With Me
                </h4>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        whileHover={{ y: -3, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex h-11 w-11 items-center justify-center rounded-2xl liquid-glass-pill text-foreground/85 hover:text-primary hover:border-primary/40 transition-colors"
                      >
                        <Icon className="h-5 w-5" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Glass Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="liquid-glass-card rounded-3xl p-6 sm:p-8 text-left">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Send a Message
              </h3>

              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Bharathi Kannan"
                      className={cn(
                        "w-full px-4 py-3 rounded-2xl liquid-glass-pill text-foreground placeholder:text-muted-foreground/70",
                        "focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all",
                        errors.name && "border-red-500/70 focus:ring-red-500/50"
                      )}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-400 mt-1.5">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className={cn(
                        "w-full px-4 py-3 rounded-2xl liquid-glass-pill text-foreground placeholder:text-muted-foreground/70",
                        "focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all",
                        errors.email &&
                          "border-red-500/70 focus:ring-red-500/50"
                      )}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400 mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder="Project inquiry or collaboration"
                    className={cn(
                      "w-full px-4 py-3 rounded-2xl liquid-glass-pill text-foreground placeholder:text-muted-foreground/70",
                      "focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all",
                      errors.subject &&
                        "border-red-500/70 focus:ring-red-500/50"
                    )}
                  />
                  {errors.subject && (
                    <p className="text-xs text-red-400 mt-1.5">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Hello, I'd like to talk about..."
                    className={cn(
                      "w-full px-4 py-3 rounded-2xl liquid-glass-pill text-foreground placeholder:text-muted-foreground/70 resize-none",
                      "focus:outline-none focus:ring-2 focus:ring-primary/60 transition-all",
                      errors.message &&
                        "border-red-500/70 focus:ring-red-500/50"
                    )}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400 mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.99 }}
                  className={cn(
                    "liquid-btn-primary w-full py-3.5",
                    isSubmitting && "opacity-75 cursor-not-allowed"
                  )}
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  <Send className="h-4 w-4" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
