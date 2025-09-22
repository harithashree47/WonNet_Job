import React,{useEffect,useState}from 'react';
import './Footer.css';
import AOS from "aos";
import "aos/dist/aos.css";

const Footer= () => {
   useEffect(()=>{
      AOS.init({duration:1000})
    },[]);

    const[subscribemail,setsubscribemail]=useState('');
    const[subscribtn,setsubscribebtn] = useState('');

      const handlesubscribe = (e) => {
        e.preventDefault();
        if (subscribemail.trim() !== "") {
          setsubscribebtn("Thanks for subscribe!");
          setsubscribemail("");
        } else {
          setsubscribebtn("Please Enter your E-Mail!");
        }
      };
  return (
    <div>
      <footer>
        <div>
          <ul className="icon-container">
            <li>
              <i
                data-aos="fade-up"
                data-aos-delay="0"
                className="fa-brands fa-instagram"
              ></i>
            </li>
            <li>
              <i
                data-aos="fade-up"
                data-aos-delay="200"
                className="fa-brands fa-facebook"
              ></i>
            </li>
            <li>
              <i
                data-aos="fade-up"
                data-aos-delay="400"
                className="fa-brands fa-twitter"
              ></i>
            </li>
            <li>
              <i
                data-aos="fade-up"
                data-aos-delay="600"
                className="fa-brands fa-youtube"
              ></i>
            </li>
            <li>
              <i
                data-aos="fade-up"
                data-aos-delay="800"
                className="fa-brands fa-google"
              ></i>
            </li>
            <li>
              <i
                data-aos="fade-up"
                data-aos-delay="1000"
                className="fa-brands fa-linkedin"
              ></i>
            </li>
          </ul>
          <div>
            <p data-aos="fade-up" data-aos-delay="1000" className="heading">
              SUBSCRIBE TO OUR NEWSLETTER
            </p>
            <input
              className="emailbox"
              value={subscribemail}
              type="email"
              placeholder="E-Mail"
              onChange={(e) => setsubscribemail(e.target.value)}
            ></input>
            <button className="subscribe-btn" onClick={handlesubscribe}>
              SUBSCRIBE
            </button>
            {subscribtn && <p className="subscribe-msg">{subscribtn}</p>}
          </div>
        </div>
        <main className="footer-main-box">
          <div data-aos="fade-up" data-aos-delay="0" className="footer-box1">
            <h1>Job seekers</h1>
            <li>Find Jobs</li>
            <li>Upload resume</li>
            <li>Career Advice</li>
            <li>Job Categories</li>
            <li>Job Alerts</li>
          </div>
          <div data-aos="fade-up" data-aos-delay="200" className="footer-box1">
            <h1>Employers</h1>
            <li> Post a job</li>
            <li> Search Resumes</li>
            <li> Employer Login</li>
            <li>Hiring solutions</li>
            <li>Recuritment Tips</li>
          </div>
          <div data-aos="fade-up" data-aos-delay="400" className="footer-box1">
            <h1>Company</h1>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Our Team</li>
            <li>Blog</li>
            <li>Success stories</li>
          </div>
          <div data-aos="fade-up" data-aos-delay="600" className="footer-box1">
            <h1>Help and Support</h1>
            <li>FAQ</li>
            <li>Legal site</li>
            <li>Report an issue</li>
            <li>Feedback</li>
            <li>site map</li>
          </div>
        </main>
      </footer>
    </div>
  );
}

export default Footer
