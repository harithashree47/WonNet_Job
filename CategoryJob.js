import AOS from "aos";
import React, { useEffect } from "react";
import './CategoryJob.css'
import "aos/dist/aos.css";

function CategoryJob() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);

  return (
    <div>
      <h1 className="catergory-heading" data-aos="fade-up" data-aos-delay="0">
        {" "}
        Explore by Category
      </h1>
      <main className="category-container">
        <div className="category-box1" data-aos="fade-up" data-aos-delay="200">
          <i className="fas fa-bullhorn text-purple-600 text-4xl"></i>
          <h4>Marketing</h4>
          <p>123 vacancy</p>
        </div>
        <div className="category-box1" data-aos="fade-up" data-aos-delay="400">
          <i className="fas fa-headset text-blue-600 text-3xl"></i>
          <h4>Customer Service</h4>
          <p>245 vacancy</p>
        </div>
        <div className="category-box1" data-aos="fade-up" data-aos-delay="600">
          <i className="fas fa-user text-blue-600 text-3xl"></i>
          <h4>Human Resource</h4>
          <p>456 vacancy</p>
        </div>
        <div className="category-box1" data-aos="fade-up" data-aos-delay="800">
          <i className="fas fa-list text-blue-600 text-3xl"></i>
          <h4>Project Management</h4>
          <p>224 vacancy</p>
        </div>
        <div className="category-box1" data-aos="fade-up" data-aos-delay="1000">
          <i className="fas fa-map text-blue-600-3xl"></i>
          <h4>Business Development</h4>
          <p>340 vacancy</p>
        </div>
      </main>
    </div>
  );
}

export default CategoryJob;
