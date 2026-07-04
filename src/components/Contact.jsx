// import { useState } from "react";
// import {
//   FaEnvelope,
//   FaPhoneAlt,
//   FaWhatsapp,
//   FaGithub,
//   FaLinkedin,
// } from "react-icons/fa";

// function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     const subject = `Portfolio message from ${formData.name || "a visitor"}`;

//     const body = `
// Name: ${formData.name}
// Email: ${formData.email}

// Message:
// ${formData.message}
//     `;

//     window.location.href = `mailto:mirazh2399@gmail.com?subject=${encodeURIComponent(
//       subject
//     )}&body=${encodeURIComponent(body)}`;
//   };

//   return (
//     <section id="contact" className="py-16 md:py-24">
//       <div className="text-center">
//         <p className="font-semibold tracking-wide text-primary">CONTACT</p>

//         <h2 className="mt-2 text-3xl font-bold md:text-4xl">
//           Let&apos;s Work Together
//         </h2>

//         <p className="mx-auto mt-4 max-w-2xl text-base-content/70">
//           Have a project in mind, a collaboration opportunity, or simply want
//           to connect? Feel free to reach out.
//         </p>
//       </div>

//       <div className="mt-12 grid gap-8 lg:grid-cols-2">
//         {/* Contact information */}
//         <div className="rounded-2xl border border-base-300 bg-base-200 p-6 md:p-8">
//           <h3 className="text-2xl font-bold">Get in Touch</h3>

//           <p className="mt-3 leading-7 text-base-content/70">
//             I am always interested in discussing new projects, learning
//             opportunities, and meaningful collaborations.
//           </p>

//           <div className="mt-8 space-y-5">
//             <a
//               href="mailto:mirazh2399@gmail.com"
//               className="group flex items-center gap-4"
//             >
//               <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-content transition group-hover:scale-110">
//                 <FaEnvelope />
//               </span>

//               <span>
//                 <span className="block text-sm text-base-content/60">Email</span>
//                 <span className="font-medium">mirazh2399@gmail.com</span>
//               </span>
//             </a>

//             <a href="tel:+8801642008569" className="group flex items-center gap-4">
//               <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-content transition group-hover:scale-110">
//                 <FaPhoneAlt />
//               </span>

//               <span>
//                 <span className="block text-sm text-base-content/60">Phone</span>
//                 <span className="font-medium">01642-008569</span>
//               </span>
//             </a>

//             <a
//               href="https://wa.me/8801642008569"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="group flex items-center gap-4"
//             >
//               <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-content transition group-hover:scale-110">
//                 <FaWhatsapp />
//               </span>

//               <span>
//                 <span className="block text-sm text-base-content/60">
//                   WhatsApp
//                 </span>
//                 <span className="font-medium">Chat on WhatsApp</span>
//               </span>
//             </a>
//           </div>

//           <div className="mt-8 flex gap-3">
//             <a
//               href="https://github.com/Miraz619"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="GitHub"
//               className="btn btn-circle btn-outline"
//             >
//               <FaGithub className="text-xl" />
//             </a>

//             <a
//               href="https://www.linkedin.com/in/miraz-hossain-4839b1340/"
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label="LinkedIn"
//               className="btn btn-circle btn-outline"
//             >
//               <FaLinkedin className="text-xl" />
//             </a>
//           </div>
//         </div>

//         {/* Contact form */}
//         <form
//           onSubmit={handleSubmit}
//           className="rounded-2xl border border-base-300 bg-base-200 p-6 md:p-8"
//         >
//           <h3 className="text-2xl font-bold">Send a Message</h3>

//           <div className="mt-6 space-y-5">
//             <label className="form-control">
//               <span className="mb-2 font-medium">Your Name</span>

//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="Enter your name"
//                 className="input input-bordered w-full"
//                 required
//               />
//             </label>

//             <label className="form-control">
//               <span className="mb-2 font-medium">Your Email</span>

//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Enter your email"
//                 className="input input-bordered w-full"
//                 required
//               />
//             </label>

//             <label className="form-control">
//               <span className="mb-2 font-medium">Your Message</span>

//               <textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 placeholder="Write your message"
//                 className="textarea textarea-bordered min-h-32 w-full"
//                 required
//               />
//             </label>

//             <button type="submit" className="btn btn-primary w-full rounded-full">
//               <FaEnvelope />
//               Send Message
//             </button>
//           </div>
//         </form>
//       </div>
//     </section>
//   );
// }

// export default Contact;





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
    const existingScript = document.querySelector(
      'script[src="https://formspace.com/embed.js"]'
    );

    if (existingScript) return;

    const script = document.createElement("script");
    script.src = "https://formspace.com/embed.js";
    script.defer = true;
    script.crossOrigin = "anonymous";

    document.body.appendChild(script);
  }, []);

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="text-center">
        <p className="font-semibold tracking-wide text-primary">CONTACT</p>

        <h2 className="mt-2 text-3xl font-bold md:text-4xl">
          Let&apos;s Work Together
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base-content/70">
          Have a project in mind, a collaboration opportunity, or simply want
          to connect? Feel free to reach out.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {/* Left: Contact information */}
        <div className="rounded-2xl border border-base-300 bg-base-200 p-6 md:p-8">
          <h3 className="text-2xl font-bold">Get in Touch</h3>

          <p className="mt-3 leading-7 text-base-content/70">
            I am always interested in discussing new projects, learning
            opportunities, and meaningful collaborations.
          </p>

          <div className="mt-8 space-y-5">
            <a
              href="mailto:mirazh2399@gmail.com"
              className="group flex items-center gap-4"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-content transition group-hover:scale-110">
                <FaEnvelope />
              </span>

              <span>
                <span className="block text-sm text-base-content/60">
                  Email
                </span>
                <span className="font-medium">mirazh2399@gmail.com</span>
              </span>
            </a>

            <a
              href="tel:+8801642008569"
              className="group flex items-center gap-4"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-content transition group-hover:scale-110">
                <FaPhoneAlt />
              </span>

              <span>
                <span className="block text-sm text-base-content/60">
                  Phone
                </span>
                <span className="font-medium">01642-008569</span>
              </span>
            </a>

            <a
              href="https://wa.me/8801642008569"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-content transition group-hover:scale-110">
                <FaWhatsapp />
              </span>

              <span>
                <span className="block text-sm text-base-content/60">
                  WhatsApp
                </span>
                <span className="font-medium">Chat on WhatsApp</span>
              </span>
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            <a
              href="https://github.com/Miraz619"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn btn-circle btn-outline"
            >
              <FaGithub className="text-xl" />
            </a>

            <a
              href="https://www.linkedin.com/in/miraz-hossain-4839b1340/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="btn btn-circle btn-outline"
            >
              <FaLinkedin className="text-xl" />
            </a>
          </div>
        </div>

        {/* Right: Formspace form */}
        <div className="rounded-2xl border border-base-300 bg-base-200 p-3 md:p-5">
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