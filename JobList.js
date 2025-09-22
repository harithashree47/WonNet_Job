import React,{useEffect, useState} from 'react';
import './Joblist.css';
import './Jobapply.css';
import "./Searchbar.css";
import AOS from "aos";
import "aos/dist/aos.css";
import {  useNavigate } from 'react-router-dom';




  

const JobList = () => {
  const [jobs, setjobs] = useState([]);
  const[search,setSearch]=useState('');
  const[error,setError]=useState('');

  const navigate = useNavigate();

  const fetchjobs=async()=>{
    let response=await fetch('http://127.0.0.1:2001/api/getjoblist');
    const data=await response.json();
    try{
      if(response.ok){
        setjobs(data);
      }
    }catch(err){
      setError("Fetching error:",err);
     }
  };

  // search jobs
  const searchJobs=async()=>{
    try{
      const response=await fetch(`http://127.0.0.1:2001/api/getjoblist?filter=role&value=${search}`);
      const data=await response.json();
      if (data.length === 0) {
        setError("No jobs found for the given role.");
      } else {
        setjobs(data);
        
      }
      setjobs(data);

    }catch(err){
      setError("Search Failed");
      
    }
  }


  useEffect(() => {
    AOS.init({ duration: 1000 });
    fetchjobs();
  }, []);
  return (
    <div>
      <h1 className="jobList-heading" data-aos="fade-right" data-aos-delay="0">
        Job Listing
      </h1>
      <div className="scrch-maincontainer">
        <div
          className="srch-container"
          data-aos="fade-up"
          data-aos-delay="0"
        >
          <div className="srch-form">
            <input
              className="srch-input"
              data-aos="fade-up"
              data-aos-delay="200"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Enter the Role"
            ></input>

             <input
              className="srch-input"
              type="text"
              data-aos="fade-up"
              data-aos-delay="400"
              placeholder="Enter the Jobtype"
            ></input>

            <input
              className="srch-input"
              type="text"
              data-aos="fade-up"
              data-aos-delay="600"
              placeholder="Enter the Location"
            ></input> 

            <button
              className="srch-btn"
              data-aos="fade-up"
              data-aos-delay="800"
              onClick={searchJobs}
            >
              Search
            </button>
          </div>
        </div>
      </div>
      
      {jobs.length > 0 ? (
        jobs.map((job) => (
          <main
            key={job.id}
            className="joblist-container"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <section
              className="img-container"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <img src={job.image} className="job-img" alt="job"></img>
              <div style={{ color: "blue", marginTop: "40px" }}>
                {job.companyname}
              </div>
            </section>

            <section
              className="job-container"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <div>
                <h2>{job.role}</h2>
                <p>{job.description}</p>
              </div>
              <div className="job-tym-icons">
                <p>
                  <i className="fas fa-location text-purple-600 text-4xl"></i>
                  {job.location}
                </p>
                <p>
                  <i className="fas fa-money-bill-wave text-purple-600 text-4xl"></i>
                  {job.salary}
                </p>
                <p>
                  <i className="fas fa-clock text-purple-600 text-4xl"></i>
                  {job.workmode}
                </p>
              </div>
            </section>

            <section
              className="job-applysection"
              data-aos="fade-up"
              data-aos-delay="800"
            >
              <div>
                <button
                  className="job-aply-btn"
                  onClick={() => navigate(`/jobapply/${job._id}`)}
                >
                  Apply Now!
                </button>
              </div>
              <div>
                <p>
                  <i className="fas fa-calendar text-purple text-2xl"></i> Date
                  Line:{job.date}
                </p>
              </div>
              {error && <p style={{ color: "red" }}>{error}</p>}
            </section>
          </main>
        ))
      ) : (
        <div style={{ color: "red", textAlign: "center" }}>
          {search ? <p>No Jobs found</p> : <p>Loading...</p>}
        </div>
      )}
    </div>
  );
}

export default JobList
