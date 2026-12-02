
import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

import "./Conditions.css";

import acutePain from "../assets/medical/Acute Pain Abdomen.png";
import gastritis from "../assets/medical/gastritis-acidity.png";
import gallstones from "../assets/medical/gallstones.png";
import appendicitis from "../assets/medical/appendicitis.png";
import hernia from "../assets/medical/hernia.png";
import breastLumps from "../assets/medical/breast-lumps.png";

gsap.registerPlugin(ScrollTrigger);

const conditions = [
  {
    title: "Acute Pain in Abdomen",
    image: acutePain,
    link: "https://drrenusurgeon.com/services/acute-pain-abdomen",
    number: "01",
  },
  {
    title: "Gastritis / Acidity",
    image: gastritis,
    link: "https://drrenusurgeon.com/services/gastritis-acid-reflux-acidity",
    number: "02",
  },
  {
    title: "Gallstones",
    image: gallstones,
    link: "https://drrenusurgeon.com/services/gallstones",
    number: "03",
  },
  {
    title: "Appendicitis",
    image: appendicitis,
    link: "https://drrenusurgeon.com/services/appendicitis",
    number: "04",
  },
  {
    title: "Hernia",
    image: hernia,
    link: "https://drrenusurgeon.com/services/hernia",
    number: "05",
  },
  {
    title: "Breast Lumps",
    image: breastLumps,
    link: "https://drrenusurgeon.com/services/breast-lumps",
    number: "06",
  },
];

function Conditions() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".condition-card", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".conditions-grid",
          start: "top 85%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="conditions-section" id="conditions">
      <div className="conditions-container">

        <div className="conditions-heading">
          <span className="conditions-label">
            EXPERTISE & SPECIALIZATION
          </span>

          <h2>
            Conditions <span>We Treat</span>
          </h2>

          <p>
            Dr. Renu offers expertise in the care of a wide range
            of conditions and has refined her clinical and surgical
            skills in the following areas.
          </p>
        </div>

        <div className="conditions-grid">
          {conditions.map((item) => (
            <a
              href={item.link}
              className="condition-card"
              key={item.number}
              target="_blank"
              rel="noreferrer"
            >
              <img
                className="condition-image"
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="condition-overlay"></div>

              <span className="condition-number">
                {item.number}
              </span>

              <div className="condition-card-content">
                <span className="condition-small-label">
                  SURGICAL CARE
                </span>

                <h3>{item.title}</h3>

                <div className="condition-link">
                  <span>Explore Condition</span>

                  <span className="condition-arrow">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Conditions;
