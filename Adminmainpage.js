import AOS from "aos";
import React, { useEffect } from "react";
import "./UserMainpage.css";
import AdminNavbar from "./AdminNavbar";
import Footer from "./Footer";
import "aos/dist/aos.css";
import CategoryJob from "./CategoryJob";
import JobList from "./JobList";



function Adminmainpage() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);

  return (
    <div>
      <div>
        <AdminNavbar />
      </div>
      <div>
        <CategoryJob/>
      </div>
      <div>
        <JobList/>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}

export default Adminmainpage;
