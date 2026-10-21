import { GraduationCap } from "lucide-react";

const education = [
  {
    dates: "2023 – 2027 (Expected)",
    title: "Bachelor's Degree in Cybersecurity",
    school: "Catholic University Institute of Buea",
    focus: ["Cybersecurity", "Computer Networking", "Secure Software"],
  },
  {
    dates: "2022 – 2023",
    title: "GCE Advanced Level – Sciences",
    school: "Holy Cross International College, Yaounde",
  },
  {
    dates: "2010 – 2021",
    title: "GCE Ordinary Level",
    school: "Holy Cross International College, Yaounde",
  },
];

const Education = () => (
  <div className="page-content education-page" id="education">
    <section className="page-heading">
      <p className="eyebrow">Learning &amp; development</p>
      <h1>Education</h1>
      <p>Academic journey and continued learning.</p>
    </section>
    <ol className="education-list">
      {education.map((item, index) => (
        <li className="education-entry" key={item.title}>
          <span className="education-date">{item.dates}</span>
          <article>
            <GraduationCap aria-hidden="true" />
            <div>
              <h2>{item.title}</h2>
              <p>{item.school}</p>
              {item.focus && (
                <>
                  <span className="section-kicker">Focus</span>
                  <ul className="plain-list">
                    {item.focus.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <span className="school-mark" aria-hidden="true">
              {index === 0 ? "CUIB" : "HCIC"}
            </span>
          </article>
        </li>
      ))}
    </ol>
    <section className="education-notes">
      <article>
        <h2>Additional practice</h2>
        <ul className="plain-list">
          <li>
            Network monitoring, port scanning, firewall configuration, and
            security documentation in controlled lab environments.
          </li>
          <li>
            Independent learning through cybersecurity platforms and practical
            exercises.
          </li>
        </ul>
      </article>
      <article>
        <h2>Languages &amp; strengths</h2>
        <p>
          <strong>Languages:</strong> English and French (fluent).
        </p>
        <p>
          <strong>Strengths:</strong> Analytical thinking, problem-solving,
          attention to detail, teamwork, and technical communication.
        </p>
      </article>
    </section>
  </div>
);

export default Education;
