import { useEffect } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Contact() {
  useEffect(() => {
    const scriptId = "formspace-embed-script";

    if (document.getElementById(scriptId)) return;

    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://formspace.com/embed.js";
    script.async = true;
    script.crossOrigin = "anonymous";

    document.body.appendChild(script);
  }, []);

  return (
    <section id="contact" className="py-16">
      <div className="text-center">
        <h2 className="text-3xl font-bold">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-base-content/70">
          Have a project idea or want to work together? Feel free to contact me.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {/* Contact information */}
        <div className="rounded-2xl border border-base-300 bg-base-200 p-6 md:p-8">
          <h3 className="text-2xl font-semibold">Contact Information</h3>

          <div className="mt-6 space-y-5">
            <a
              href="mailto:mirazh2399@gmail.com"
              className="flex items-center gap-4 transition hover:text-primary"
            >
              <FaEnvelope className="text-xl text-primary" />
              <span>mirazh2399@gmail.com</span>
            </a>

            <a
              href="tel:+8801642008569"
              className="flex items-center gap-4 transition hover:text-primary"
            >
              <FaPhoneAlt className="text-xl text-primary" />
              <span>01642008569</span>
            </a>

            <a
              href="https://wa.me/8801642008569"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 transition hover:text-primary"
            >
              <FaWhatsapp className="text-xl text-primary" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="mt-8 flex gap-4">
            <a
              href="https://github.com/Miraz619"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-circle btn-outline"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/miraz-hossain-4839b1340/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-circle btn-outline"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Formspace form */}
        <div className="min-h-[650px] overflow-hidden rounded-2xl border border-base-300 bg-base-200 p-3 md:p-5">
          <div
            data-formspace="https://ministerial-rescue-726.forms.space/contact-me-zvnzpm"
            style={{ width: "100%", minHeight: "600px" }}
          />
        </div>
      </div>
    </section>
  );
}

export default Contact;