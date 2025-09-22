import AOS from "aos";
import React, { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CategoryJob from "./CategoryJob";
import "aos/dist/aos.css";
import JobList from "./JobList";


function UserMainpage() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);

  return (
    <div className="usermaincontainer">
      <div>
        <Navbar />
        </div>
          <div>
            <CategoryJob/>
          </div>
          <div>
            <JobList/>
            <div>
              <Footer />
            </div>
          </div>
        </div>
      
    
  );
}

export default UserMainpage;
