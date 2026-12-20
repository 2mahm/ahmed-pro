import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaWhatsapp, FaFacebook, FaBehance, FaLinkedin } from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";
import "./Contact.css";

const SOCIALS = [
  { icon: <FaWhatsapp />, href: "https://wa.me/+201011033409", label: "WhatsApp" },
  { icon: <FaFacebook />, href: "https://www.facebook.com/ahmed.meto.3150", label: "Facebook" },
  { icon: <FaBehance />, href: "https://www.behance.net/ahmedmeto4", label: "Behance" },
  { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/ahmed-metwlly-20804026b/", label: "LinkedIn" },
];

function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="section-header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">Contact</p>
          <h2 className="section-title">
            Let&apos;s Work <span>Together</span>
          </h2>
        </motion.div>
      </div>

      <div className="contact-inner">
        {/* Quick contact pills */}
        <motion.div
          className="contact-info-row"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <a href="mailto:ahmed.metwaly@email.com" className="contact-info-pill">
            <FiMail /> ahmed.metwaly@email.com
          </a>
          <a href="https://wa.me/+201011033409" target="_blank" rel="noopener noreferrer" className="contact-info-pill">
            <FiPhone /> +20 101 103 3409
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          className="contact-socials"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          {SOCIALS.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
              aria-label={label}
            >
              {icon}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
