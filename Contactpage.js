import React, { useState, useEffect } from "react";
import "./Contact.css";
import AOS from "aos";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "aos/dist/aos.css";

function Contact() {
  const [contactdetails,setContactdetails]=useState({firstname:"",lastname:"",mail:"",textmsg:""})
  const [error, setError] = useState("");
  const[message,setMessgae]=useState("");

  const handleOnchange=(e)=>{
    const{name,value}=e.target;
    setContactdetails({...contactdetails,[name]:value})
  }

  const handleclick = async(e) => {
    e.preventDefault();
    setMessgae('');

    if (contactdetails.firstname.trim() === "") {
      setError("please enter the First Name");
      
    } else if (contactdetails.lastname.trim() === "") {
      setError("please enter the Last Name");
    } else if (contactdetails.textmsg.trim() === "") {
      setError("please enter the Message");
    } else if (contactdetails.mail.trim() === "") {
      setError("please enter the Mail");
      return;
    }

      const payload={
        firstname:contactdetails.firstname,
        lastname:contactdetails.lastname,
        textmsg:contactdetails.textmsg,
        mail:contactdetails.mail
      }

      try{
        const response = await fetch("http://127.0.0.1:2001/contactpg",{
          method:'POST',
          headers:{"content-Type":"application/json"},
          body:JSON.stringify(payload)
        });
        const data=await response.json();
        if(response.ok){
          setMessgae(data.message || "Thanks for contacting us");
        }else{
          setError(data.error || "Registration failed")
        }

      }catch(err){
        console.log("Registration error:",err);
        setError("Server error")
        
      }    
  };

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div>
        <div className="contactsection">
          <h1 className="heading" data-aos="fade-up" data-aos-delay="200">
            Contact us
          </h1>
          <h1 data-aos="fade-up" data-aos-delay="400">
            HAVE QUESTIONS ABOUT JOBS OR HIRING ?
          </h1>
          <div data-aos="zoom-in-right" data-aos-delay="1000">
            <h3> 📍 INDIA </h3>
            <h3> WonNet Jobs HQ, 1023 Work Street,Banglore, KA-560001</h3>
            <p>
              💬 We'd love to hear from you! Whether you're looking for your
              dream job or seeking the best talent, drop us a mesaage!
            </p>
          </div>
        </div>
        <div className="formbox">
          <form>
            <div
              data-aos="fade-right"
              data-aos-delay="600"
              className="formboxchild"
            >
              <i
                data-aos="fade-right"
                data-aos-delay="600"
                className="fas fa-user"
              ></i>
              <input
                type="text"
                className="contct-box"
                placeholder="First Name"
                required
                name="firstname"
                value={contactdetails.firstname}
                onChange={handleOnchange}
              ></input>{" "}
              <br></br>
            </div>
            <div
              data-aos="fade-right"
              data-aos-delay="800"
              className="formboxchild"
            >
              <i
                data-aos="fade-right"
                data-aos-delay="600"
                className="fas fa-user"
              ></i>
              <input
                type="text"
                className="contct-box"
                placeholder="Last Name"
                required
                name="lastname"
                value={contactdetails.lastname}
                onChange={handleOnchange}
              ></input>{" "}
              <br></br>
            </div>
            <div
              data-aos="fade-right"
              data-aos-delay="1000"
              className="formboxchild"
            >
              <i
                data-aos="fade-right"
                data-aos-delay="600"
                className="fas fa-envelope"
              ></i>
              <input
                type="email"
                className="contct-box"
                placeholder="E-Mail"
                required
                name="mail"
                value={contactdetails.mail}
                onChange={handleOnchange}
              ></input>{" "}
              <br></br>
            </div>
            <div
              data-aos="fade-right"
              data-aos-delay="1200"
              className="formboxchild"
            >
              <i
                data-aos="fade-right"
                data-aos-delay="600"
                className="fas fa-comment"
              ></i>
              <textarea
                placeholder="Message"
                className="message-box"
                rows={3}
                required
                name="textmsg"
                value={contactdetails.textmsg}
                onChange={handleOnchange}
              ></textarea>{" "}
              <br></br>
            </div>
            <div
              data-aos="fade-right"
              data-aos-delay="1400"
              className="formboxchild"
            >
              <button className="snd-btn" onClick={handleclick}>
                Send
              </button>{" "}
              <br></br>
            </div>

            {message && (
              <p
                style={{
                  padding: "40px",
                  fontSize: "20px",
                  textAlign: "center",
                  color: "green",
                }}
              >
                {message}
              </p>
            )}
            {error && (
              <p
                style={{
                  padding: "40px",
                  fontSize: "20px",
                  textAlign: "center",
                  color: "red",
                }}
              >
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}

export default Contact;
