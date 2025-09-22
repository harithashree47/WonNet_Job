import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Jobapply = () => {
  const { id } = useParams();
  const [jobList, setJobList] = useState(null);
  const [error, setError] = useState("");
  const [userdetails, setUserdetails] = useState({
    username: "",
    email: "",
    userdescription: "",
  });
  const [message, setMessage] = useState("");

  const handleOnchange = (e) => {
    const { name, value } = e.target;
    setUserdetails({ ...userdetails, [name]: value });
  };

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await fetch(
          `http://127.0.0.1:2001/api/getjoblist/${id}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch job");
        }
        const data = await response.json();
        setJobList(data);
      } catch (error) {
        setError(error.message || "Something went wrong");
      }
    };
    fetchJob();
  }, [id]);

  const handlesubmit = async (e) => {
    e.preventDefault();
    setError(""); 

    if (
      !userdetails.username ||
      !userdetails.email ||
      !userdetails.userdescription
    ) {
      setError("All details are required");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:2001/api/jobapply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userdetails),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(
          data.message ||
            `Dear ${userdetails.username}, your application was submitted.`
        );
        setUserdetails({
          username: "",
          email: "",
          userdescription: "",
        });
      } else {
        setError(data.error || "Application Failed");
      }
    } catch (error) {
      setError("Server Error: " || error.message);
    }
  };

  if (error) return <p>{error}</p>;
  if (!jobList) return <p>Loading...</p>;

  return (
    <div>
      <div>
        <Navbar/>
      </div>
      <div className="job-applymainbox" data-aos="fade-up" data-aos-delay="200">
        <h1
          data-aos="fade-up-right"
          data-aos-delay="200"
          style={{ textAlign: "center", color: "#ffff" }}
        >
          Job Application for {jobList.companyname}
        </h1>
        <p data-aos="fade-up-right" data-aos-delay="400">
          <strong>Role:</strong> {jobList.role}
        </p>
        <p data-aos="fade-up-right" data-aos-delay="600">
          <strong>Description:</strong> {jobList.description}
        </p>
        <p data-aos="fade-up-right" data-aos-delay="800">
          <strong>Salary:</strong> {jobList.salary}
        </p>
        <p data-aos="fade-up-right" data-aos-delay="1000">
          <strong>Job Type:</strong> {jobList.workmode}
        </p>
        <p data-aos="fade-up-right" data-aos-delay="1200">
          <strong>Location:</strong> {jobList.location}
        </p>
        <p data-aos="fade-up-right" data-aos-delay="1400">
          <strong>Date:</strong> {jobList.date}
        </p>
      </div>

      <form onSubmit={handlesubmit}>
        <input
          type="text"
          placeholder="User Name"
          value={userdetails.username}
          name="username"
          onChange={handleOnchange}
        />
        <input
          type="email"
          placeholder="E-Mail"
          name="email"
          value={userdetails.email}
          onChange={handleOnchange}
        />
        <textarea
          name="userdescription"
          value={userdetails.userdescription}
          placeholder="Why are you suitable for this job?"
          onChange={handleOnchange}
        ></textarea>
        <button type="submit">Submit Application</button>
        {message && <p>{message}</p>}
      </form>
      <div><Footer/></div>
    </div>
  );
};

export default Jobapply;
