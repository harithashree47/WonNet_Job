import React, { useState, useEffect } from "react";
import "./Adminjobpage.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "./Footer";
import AdminNavbar from "./AdminNavbar";

function Adminjobpage() {
 
  const [job, setJob] = useState({
    title: "",
    description: "",
    salary: "",
    location: "",
    type: "",
    date: "",
  });
  const [companydata, setcompanydata] = useState([]);
  const [editCompanydata, seteditCompanydata] = useState(null);
  const [error, seterror] = useState("");
  const [message, setmessage] = useState("");

  //for onchange function
  const handlechange = (e) => {
    const { name, value } = e.target;
    setJob({ ...job, [name]: value });
  };

  //get method to show
  const fetchCompanydata = async () => {
    try {
      const response = await fetch("http://127.0.0.1:2001/cdata");
      if (!response.ok) throw new error("failed to fetch Comapany data");
      const data = await response.json();
      setcompanydata(data);
    } catch (err) {
      seterror("Could not fetch Cdata");
      console.log("Fetch Cdata Error:", err);
    }
  };

  useEffect(() => {
    AOS.init({ duration: 1000 });
    fetchCompanydata();
  }, []);

  const handleAddJob = async (e) => {
    e.preventDefault();
    seterror("");
    setmessage("");

    try {
      let response;
      //edit and update cdetails
      //put method => get and post
      if (editCompanydata) {
        //update Companydata
        response = await fetch(
          `https://127.0.0.1:2001/cdata/${editCompanydata._id}`,
          {
            method: "GET",
            headers: { "content-Type": "application/json" },
            body: JSON.stringify({
              title: job.title,
              description: job.description,
              salary: job.salary,
              location: job.location,
            }),
          }
        );
      } else {
        //register new user
        //send to db
        response = await fetch("http://127.0.0.1:2001/comreg", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: job.title,
            description: job.description,
            salary: job.salary,
            location: job.location,
            type: job.type,
            date: job.date,
          }),
        });
        const data = await response.json();
        if (response.ok) {
          setmessage(data.message || "company registered successfully");
          setJob({
            title: "",
            description: "",
            salary: "",
            location: "",
            type: "",
            date: "",
          });
          fetchCompanydata();
        } else {
          seterror(data.error || "Operation failed");
        }
      }
    } catch (error) {
      console.log("Server Error:", error);
      seterror("Error:", error);
    }
  };

  //edit details
  const handleEdit = (j) => {
    seteditCompanydata(j);
    setcompanydata({
      title: j.title,
      description: j.description,
      salary: j.salary,
      location: j.location,
      type: j.type,
      date: j.date,
    });
  };

  // delete details
  const handleDelete = async (id) => {
    if (!window.confirm("Are You sure you want to delete this Company details"))
      return;

    try {
      const response = await fetch(`http://127.0.0.1:2001/cdata/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (response.ok) {
        setmessage(data.message);
        fetchCompanydata();
      } else {
        seterror(data.error || "Failed to delete Company details ");
      }
    } catch (err) {
      console.error("Delete error:", err);
      seterror("failed to connect to server");
    }
  };

  return (
    <div>
      <div>
        <AdminNavbar />
      </div>

      <form className="myform" onSubmit={handleAddJob}>
        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          style={{ textAlign: "center", fontSize: "30px" }}
        >
          ADD A NEW JOB
        </h1>
        <input
          data-aos="fade-up"
          data-aos-delay="400"
          className="form-box"
          type="text"
          placeholder="Job Title"
          value={job.title}
          name="title"
          onChange={handlechange}
          required
        ></input>
        <input
          data-aos="fade-up"
          data-aos-delay="400"
          className="form-box"
          type="text"
          placeholder="Job Description"
          name="description"
          value={job.description}
          onChange={handlechange}
          required
        ></input>
        <input
          data-aos="fade-up-right"
          data-aos-delay="600"
          className="form-box"
          type="text"
          placeholder="Salary"
          name="salary"
          value={job.salary}
          onChange={handlechange}
          required
        ></input>
        <input
          data-aos="fade-up-right"
          data-aos-delay="800"
          className="form-box"
          type="text"
          placeholder="Location"
          name="location"
          value={job.location}
          onChange={handlechange}
          required
        ></input>
        <input
          data-aos="fade-up-right"
          data-aos-delay="1000"
          className="form-box"
          type="date"
          placeholder="Date"
          name="date"
          value={job.date}
          onChange={handlechange}
          required
        ></input>
        <select
          data-aos="fade-up-right"
          data-aos-delay="1200"
          className="form-box-text"
          name="type"
          value={job.type}
          onChange={handlechange}
          required
        >
          <option value="">Select type</option>
          <option value="Part time">Part time</option>
          <option value="Full time"> Full time</option>
        </select>
        <button
          data-aos="fade-up"
          data-aos-delay="100"
          className="add-btn"
          type="submit"
        >
          Add
        </button>{" "}
        <br></br>
        {error && (
          <p style={{ color: "red", padding: "20px", textAlign: "center" }}>
            {error}
          </p>
        )}
        {message && (
          <p style={{ color: "green", padding: "20px", textAlign: "center" }}>
            {message}
          </p>
        )}
      </form>

      <div className="card-heading-section">
        {companydata.length === 0 ? (
          <p>No Jobs Added yet</p>
        ) : (
          <h1> Featured Job</h1>
        )}
      </div>
      <div className="card-section">
        {companydata.map((j) => (
          <div
            data-aos="fade-up"
            data-aos-delay="800"
            className="table1"
            key={j.id}
          >
            <div
              data-aos="zoom-in"
              data-aos-delay="1000"
              className="table1box1"
            >
              <div>
                <h2 className="table1box2">{j.title}</h2>
              </div>
              <br></br>

              <div>
                <button
                  data-aos="fade-up"
                  data-aos-delay="1000"
                  className="aply-btn"
                  onClick={() => handleDelete(j)}
                >
                  Edit
                </button>{" "}
                <br></br>
                <button
                  className="remove-btn"
                  onClick={() => handleDelete(j.id)}
                >
                  Remove
                </button>{" "}
                <p className="descbox">{j.description}</p>
              </div>
            </div>
            <div className="table1-box1child1">
              <p className="table1-child1">
                <i className="fas fa-location text-purple-600 text-4xl"></i>{" "}
                {j.location}
              </p>
              <p className="table1-child1">
                <i className="fas fa-clock text-purple-600 text-4xl"></i>{" "}
                {j.type}
              </p>
              <p className="table1-child1">
                <i className="fas fa-money-bill-wave text-purple-600 text-4xl"></i>{" "}
                {j.salary}
              </p>
              <p className="table1-child1">
                <i className="fas fa-calendar text-purple text-2xl"></i>Date
                line : {j.date}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="card-heading-section">
        {companydata.length === 0 ? null : <h1>Full Time Jobs</h1>}
      </div>

      <div className="card-section">
        {companydata
          .filter((j) => j.type === "Full time")
          .map((j) => (
            <div
              data-aos="fade-up"
              data-aos-delay="800"
              className="table1"
              key={j.id}
            >
              <div
                data-aos="zoom-in"
                data-aos-delay="1000"
                className="table1box1"
              >
                <div>
                  <h2 className="table1box2">{j.title}</h2>
                </div>{" "}
                <br></br>
                <div>
                  <button
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="aply-btn"
                    onClick={() => handleEdit(j)}
                  >
                    Edit
                  </button>{" "}
                  <br></br> <br></br>
                  <button
                    className="remove-btn"
                    onClick={() => handleDelete(j.id)}
                  >
                    Remove
                  </button>
                  <p className="descbox">{j.description}</p>
                </div>
              </div>
              <div className="table1-box1child1">
                <p className="table1-child1">
                  <i className="fas fa-location text-purple-600 text-4xl"></i>{" "}
                  {j.location}
                </p>
                <p className="table1-child1">
                  <i className="fas fa-clock text-purple-600 text-4xl"></i>{" "}
                  {j.type}
                </p>
                <p className="table1-child1">
                  <i className="fas fa-money-bill-wave text-purple-600 text-4xl"></i>{" "}
                  {j.salary}
                </p>
                <p className="table1-child1">
                  <i className="fas fa-calendar text-purple text-2xl"></i>{" "}
                  {j.date}
                </p>
              </div>
            </div>
          ))}
      </div>

      <div className="card-heading-section">
        {companydata.length === 0 ? null : <h1>Part Time Jobs</h1>}
      </div>

      <div className="card-section">
        {companydata
          .filter((j) => j.type === "Part time")
          .map((j) => (
            <div
              data-aos="fade-up"
              data-aos-delay="800"
              className="table1"
              key={j.id}
            >
              <div
                data-aos="zoom-in"
                data-aos-delay="1000"
                className="table1box1"
              >
                <div>
                  <h2 className="table1box2">{j.title}</h2>
                </div>{" "}
                <br></br>
                <div>
                  <button
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="aply-btn"
                    onClick={() => handleEdit(j)}
                  >
                    Edit{" "}
                  </button>{" "}
                  <br></br>
                  <button
                    className="remove-btn"
                    onClick={() => handleDelete(j.id)}
                  >
                    Remove
                  </button>
                  <p className="descbox">{j.description}</p>
                </div>
              </div>
              <div className="table1-box1child1">
                <p className="table1-child1">
                  <i className="fas fa-location text-purple-600 text-4xl"></i>{" "}
                  {j.location}
                </p>
                <p className="table1-child1">
                  <i className="fas fa-clock text-purple-600 text-4xl"></i>{" "}
                  {j.type}
                </p>
                <p className="table1-child1">
                  <i className="fas fa-money-bill-wave text-purple-600 text-4xl"></i>{" "}
                  {j.salary}
                </p>
                <p className="table1-child1">
                  <i className="fas fa-calendar text-purple text-2xl"></i>{" "}
                  {j.date}
                </p>
              </div>
            </div>
          ))}
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}

export default Adminjobpage;
