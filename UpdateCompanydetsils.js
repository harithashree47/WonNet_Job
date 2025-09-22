import React, { useEffect, useState } from "react";

const UpdateCompanydetails = () => {
  const [formdata, setformdata] = useState({
    company_name:"",
    role:"",
    salary:""
  });

  const [companydata, setcompanydata] = useState([]);
  const[editCompanydata,seteditCompanydata]=useState(null);
  const [error, seterror] = useState("");
  const [message, setmessage] = useState("");


  //for onchange function
  const handlechange = (e) => {
    const { name, value } = e.target;
    setformdata({ ...formdata, [name]: value });
  };


//get method to show 
const fetchCompanydata=async()=>{
  try{
    const response=await fetch("http://127.0.0.1:3002/cdata");
    if(!response.ok)
      throw new Error("failed to fetch Cdata");
    const data=await response.json();
    setcompanydata(data);
  }catch(err){
    seterror("Could not fetch Cdata");
    console.log("Fetch Cdata Error:",err)
  }
};

useEffect(()=>{
  fetchCompanydata();
},[])

const handlesubmit=async(e)=>{
  e.preventDefault();
  seterror('');
  setmessage('');

  

  try{
    let response;
    //edit and update cdetails
    //put method => get and post
    if(editCompanydata){
        //update Companydata
        response = await fetch(
          `http://127.0.0.1:3002/cdata/${editCompanydata._id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              company_name: formdata.company_name,
              role: formdata.role,
              salary: formdata.salary,
            }),
          }
        );
        
    }else{
      //register new user
      //send to db
      response = await fetch("http://127.0.0.1:3002/comreg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company_name: formdata.company_name,
          role: formdata.role,
          salary: formdata.salary,
        }),
      });
    }
    
      
  

    
  const data=await response.json();
  if(response.ok){
    setmessage(data.message || "registered successfully");
    setformdata({name:"",role:"",salary:""});
    fetchCompanydata();
  }else{
    seterror(data.error || "Operation failed")
  }
}catch(err){
  console.error("Submit error",err);
  seterror("failed to connect to server")
}
};

//edit details
const handleEdit=(details)=>{
    seteditCompanydata(details);
    setcompanydata({
      company_name: details.company_name,
      role: details.role,
      salary: details.salary,
    });
}

// delete details
const handleDelete= async(id)=>{
  if(!window.confirm("Are You sure you want to delete this Company details")) return;

  try {
    const response = await fetch(`http://127.0.0.1:3002/cdata/${id}`, {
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
    console.error("Delete error:",err);
    seterror("failed to connect to server")
  }

}

  return (
    <div
      className="d-flex justify-content-center"
      style={{ maxWidth: "800px", margin: "0 auto" }}
    >
      <div style={{ marginBottom: "30px" }}>
        <h2 className="title">
          {editCompanydata ? "Update" : "Register"} Company details
        </h2>
        <form
          className="bg-secondary p-4 m-3 text-white rounded"
          onSubmit={handlesubmit}
        >
          <div className="p-2">
            <label>Company Name:</label>
            <input
              type="text"
              name="company_name"
              value={formdata.company_name}
              placeholder="Company Name"
              onChange={handlechange}
            ></input>
          </div>

          <div className="p-2">
            <label>Role :</label>
            <input
              type="text"
              name="role"
              value={formdata.role}
              placeholder="Role"
              onChange={handlechange}
            ></input>
          </div>

          <div className="p-2">
            <label>Salary :</label>
            <input
              type="text"
              name="salary"
              value={formdata.salary}
              placeholder="salary"
              onChange={handlechange}
            ></input>
          </div>

          {error && <p>{error}</p>}
          {message && <p>{message}</p>}

          <button type="submit" className="btn btn-primary">
            {editCompanydata ? "Update" : "Register"}
          </button>
        </form>

        {/* user table */}

        <div>
          <h2>Registered Company</h2>
          <table
            border={1}
            cellPadding={8}
            style={{
              marginTop: "10px",
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr>
                <th>Company ID</th>
                <th>Company Name</th>
                <th>Role</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companydata.length > 0 ? (
                companydata.map((details) => (
                  <tr key={details._id}>
                    <td>{details._id}</td>
                    <td>{details.company_name}</td>
                    <td>{details.role}</td>
                    <td>{details.salary}</td>

                    <td>
                      <button
                      className="btn btn-secondary"
                        onClick={() => handleEdit(details)}
                        style={{ marginRight: "10px" }}
                      >
                        🖊Edit
                      </button>
                    </td>

                    <td>
                      <button
                      className="btn btn-info"
                        onClick={() => handleDelete(details._id)}
                        style={{ marginRight: "10px" }}
                      >
                        🗑 Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="text-align-center">
                    No User Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UpdateCompanydetails;
