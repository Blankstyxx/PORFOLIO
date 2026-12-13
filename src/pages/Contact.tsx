import type { FormEvent } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import githubIcon from "../assets/github.png";
import linkedinIcon from "../assets/linkined.png";

const contacts = [
  {
    label: "Email",
    value: "pdibaki@gmail.com",
    href: "mailto:pdibaki@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+237 6 58 57 40 98",
    href: "tel:+237650574098",
    icon: Phone,
  },
  {
    label: "Location",
    value: "Yaounde, Cameroon",
    href: "https://maps.google.com/?q=Yaounde,Cameroon",
    icon: MapPin,
  },
  {
    label: "GitHub",
    value: "github.com/Blankstyxx",
    href: "https://github.com/Blankstyxx",
    image: githubIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/dibaki-miguel-437b8a2a3",
    href: "https://www.linkedin.com/in/dibaki-miguel-437b8a2a3",
    image: linkedinIcon,
  },
];

const Contact = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("Name") ?? "");
    const email = String(form.get("Email") ?? "");
    const subject = String(form.get("Subject") ?? "Portfolio inquiry");
    const message = String(form.get("Message") ?? "");
    const body = `From: ${name} (${email})\n\n${message}`;
    window.location.href = `mailto:pdibaki@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
  <div className="page-content contact-page" id="contact">
    <section className="page-heading">
      <p className="eyebrow">Start a conversation</p>
      <h1>
        Let's build something <span>secure.</span>
      </h1>
      <p>
        Have a project, internship opportunity, or cybersecurity discussion?
        Let's connect.
      </p>
    </section>
    <section className="contact-layout">
      <div className="contact-details">
        <h2>Get in touch</h2>
        <ul>
          {contacts.map(({ label, value, href, icon: Icon, image }) => (
            <li key={label}>
              {image ? (
                <img className="contact-icon-image" src={image} alt="" aria-hidden="true" />
              ) : (
                Icon && <Icon aria-hidden="true" />
              )}
              <span>
                <small>{label}</small>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {value}
                </a>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <form
        className="contact-form"
        action="mailto:pdibaki@gmail.com"
        method="post"
        encType="text/plain"
        onSubmit={handleSubmit}
      >
        <label htmlFor="contact-name">
          Name
          <input
            id="contact-name"
            name="Name"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </label>
        <label htmlFor="contact-email">
          Email
          <input
            id="contact-email"
            name="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>
        <label htmlFor="contact-subject">
          Subject
          <select id="contact-subject" name="Subject" defaultValue="">
            <option value="" disabled>
              Select a topic
            </option>
            <option>Project inquiry</option>
            <option>Internship opportunity</option>
            <option>Other</option>
          </select>
        </label>
        <label htmlFor="contact-message">
          Message
          <textarea
            id="contact-message"
            name="Message"
            rows={4}
            placeholder="How can I help?"
            required
          />
        </label>
        <button className="button button-primary" type="submit">
          Send message <ArrowRight aria-hidden="true" />
        </button>
      </form>
    </section>
    <section className="connect-strip">
      <div>
        <h2>Let's stay connected</h2>
        <p>Follow my journey and see what I'm building.</p>
      </div>
      <div className="connect-icons">
        <a href="https://github.com/Blankstyxx" aria-label="GitHub">
          <img src={githubIcon} alt="" />
        </a>
        <a href="https://www.linkedin.com/in/dibaki-miguel-437b8a2a3" aria-label="LinkedIn">
          <img src={linkedinIcon} alt="" />
        </a>
        <a href="mailto:pdibaki@gmail.com" aria-label="Email">
          <Mail />
        </a>
      </div>
    </section>
  </div>
  );
};

export default Contact;
