import { Code2, Network, ShieldCheck, Bug } from "lucide-react";
import profileImage from "../assets/profile.jpg";
import teamImage from "../assets/profile2.jpg";

const interests = [
  { title: "Penetration Testing", icon: Bug },
  { title: "Web Development", icon: Code2 },
  { title: "Web Application Security", icon: ShieldCheck },
  { title: "Networking", icon: Network },
];
const journey = ["Learn", "Build", "Test", "Secure", "Improve"];

const About = () => (
  <div className="page-content about-page" id="about">
    <section className="page-heading">
      <p className="eyebrow">The person behind the work</p>
      <h1>About Me</h1>
      <p>
        Cybersecurity student building practical skills across security,
        networking, and software development.
      </p>
    </section>
    <section className="profile-block">
      <figure className="profile-photo-frame">
        <img
          className="profile-photo profile-photo-primary"
          src={profileImage}
          alt="Dibaki Miguel Pharell working at a computer"
          loading="lazy"
          decoding="async"
        />
        <img
          className="profile-photo profile-photo-alternate"
          src={teamImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div>
        <h2>
          I'm <span>Dibaki Miguel Pharell.</span>
        </h2>
        <p>
          I'm pursuing a Bachelor's degree in Cybersecurity at the Catholic
          University Institute of Buea. I enjoy building useful software and
          understanding how to protect it.
        </p>
        <p className="section-kicker">Areas I keep exploring</p>
        <ul className="interest-list">
          {interests.map(({ title, icon: Icon }) => (
            <li key={title} className="pl-3">
              <Icon aria-hidden="true" />
              <span className="pl-2 ">{title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <section className="journey-block">
      <h2>My journey</h2>
      <ol className="journey-list">
        {journey.map((step, index) => (
          <li key={step}>
            <span className="journey-number">0{index + 1}</span>
            <strong>{step}</strong>
            <small>
              {
                [
                  "Understand",
                  "Create",
                  "Find vulnerabilities",
                  "Apply",
                  "Keep growing",
                ][index]
              }
            </small>
          </li>
        ))}
      </ol>
    </section>
    <section className="philosophy-block">
      <blockquote>“Security is not a product. It's a process.”</blockquote>
      <div className="philosophy-journey">
        <h2>Personal philosophy</h2>
        <ol aria-label="Security process, from learning to improvement">
          {journey.map((step, index) => (
            <li key={step}>
              <span className="philosophy-step-number">0{index + 1}</span>
              <span className="philosophy-step-label">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  </div>
);

export default About;
