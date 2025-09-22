import AOS from "aos";
import React, { useEffect } from "react";
import "./About.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "aos/dist/aos.css";
const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div>
      <div>
        <Navbar />
        <div>
          <h1 className="heading" data-aos="fade-up" data-aos-delay="400">
            About us
          </h1>
          <h2 className="heading2" data-aos="fade-up" data-aos-delay="1000">
            Welcome WonNet Jobs – Your Trusted Career Partner!
          </h2>
        </div>
        <div>
          <p className="heading3" data-aos="fade-up" data-aos-delay="1200">
            {" "}
            At <span style={{ color: "blue" }}> WonNet Jobs </span> we believe
            finding the right job should be simple, smart, and stress-free.
            <br></br>
            Our platform connects job seekers with top companies across various
            industries and locations.<br></br> Whether you're a fresher, a
            professional, or looking for a career change — we’re here to help
            you land your dream job 💼{" "}
          </p>
        </div>
        <h2 className="heading4" data-aos="fade-up" data-aos-delay="1300">
          What Drives Us
        </h2>
        <section className="mainbox">
          <div data-aos="fade-right" data-aos-delay="1400" className="box1">
            <h1 className="box1-h1">🎯 Our Mission</h1>
            <p>
              To simplify the job search process with verified listings and
              smart tools.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="1600" className="box1">
            <h1 className="box1-h1">💡 Our Values</h1>
            <p>
              We believe in innovation, user trust, and long-term career
              success.
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="1800" className="box1">
            <h1 className="box1-h1">👥 Who We Help</h1>
            <p>
              Students, freshers, experienced professionals, and remote job
              seekers.
            </p>
          </div>
        </section>
        <div>
          <h2
            data-aos="fade-down-right"
            data-aos-delay="1000"
            className="finalhead"
          >
            Start your journey with WonNet Jobs - where your dream job
            begins!
          </h2>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
