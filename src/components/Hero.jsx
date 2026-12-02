
import React, { useEffect } from "react";
import gsap from "gsap";
import {
  Award,
  Stethoscope,
  CalendarDays,
  Phone,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  HeartPulse
} from "lucide-react";

import "./Hero.css";
import doctorImage from "../assets/doctor.png";

function Hero() {
  useEffect(() => {
    const ctx = gsap.context(() => {

      // Entrance animation - never hide content
      gsap.from(
        ".hero-tag, .hero-content h1, .hero-description, .hero-qualifications > div, .hero-buttons a, .hero-trust, .hero-bottom-details",
        {
          y: 18,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform"
        }
      );

      gsap.from(".hero-image-frame", {
        y: 18,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform"
      });

      gsap.from(".hero-floating-card", {
        x: 15,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform"
      });

      // Background animations
      gsap.to(".hero-orb-one", {
        x: 30,
        y: -25,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".hero-orb-two", {
        x: -25,
        y: 25,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".hero-image-glow", {
        scale: 1.12,
        opacity: 0.5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".hero-ring-one", {
        rotation: 360,
        duration: 35,
        repeat: -1,
        ease: "none"
      });

      gsap.to(".hero-ring-two", {
        rotation: -360,
        duration: 45,
        repeat: -1,
        ease: "none"
      });

      gsap.to(".hero-floating-card", {
        y: -10,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" id="home">

      <div className="hero-background-grid"></div>
      <div className="hero-orb hero-orb-one"></div>
      <div className="hero-orb hero-orb-two"></div>
      <div className="hero-orb hero-orb-three"></div>

      <div className="hero-container">

        <div className="hero-content">

          <span className="hero-tag">
            <Award size={17} />
            Experienced General & Laparoscopic Surgeon
            <Sparkles size={14} />
          </span>

          <h1>
            Expert Surgical Care
            <span>With a Personal Touch</span>
          </h1>

          <p className="hero-description">
            Dr. Renu Pimpale provides advanced surgical care with
            expertise in General Surgery, Laparoscopic Surgery
            and Proctology.
          </p>

          <div className="hero-qualifications">

            <div>
              <CheckCircle2 />
              <span>MBBS, MS – General Surgery</span>
            </div>

            <div>
              <CheckCircle2 />
              <span>FMAS (MUHS)</span>
            </div>

            <div>
              <CheckCircle2 />
              <span>FIAGES</span>
            </div>

            <div>
              <CheckCircle2 />
              <span>Proctologist & Colorectal Surgeon</span>
            </div>

          </div>

          <div className="hero-buttons">

            <a href="#contact" className="hero-primary-btn">
              <CalendarDays size={19} />
              Book Appointment
              <span className="button-shine"></span>
            </a>

            <a href="tel:+919850085079" className="hero-secondary-btn">
              <Phone size={19} />
              Call Now
            </a>

          </div>

          <div className="hero-trust">
            <Stethoscope />
            <span>15+ Years of Surgical Experience</span>
          </div>

          <div className="hero-bottom-details">
            <div>
              <ShieldCheck />
              <span>Expert Surgical Care</span>
            </div>

            <div>
              <HeartPulse />
              <span>Patient-Focused Approach</span>
            </div>
          </div>

        </div>

        <div className="hero-image-area">

          <div className="hero-image-glow"></div>

          <div className="hero-ring hero-ring-one"></div>
          <div className="hero-ring hero-ring-two"></div>

          <div className="hero-image-frame">

            <img
              src={doctorImage}
              alt="Dr. Renu Pimpale"
            />

            <div className="hero-image-caption">
              GENERAL & LAPAROSCOPIC SURGEON
            </div>

          </div>

          <div className="hero-floating-card">
            <div className="hero-award-icon">
              <Award />
            </div>

            <div>
              <strong>15+ Years</strong>
              <span>Surgical Experience</span>
            </div>
          </div>

          <div className="hero-side-decoration">
            <Sparkles />
          </div>

          <div className="hero-image-dot"></div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
