import React,{useEffect} from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Navbar.css';
import { Link} from 'react-router-dom';
import companylogo from "./image/compylogo.png";
 

 

const AdminNavbar = () => {
  useEffect(()=>{
    AOS.init({duration:1000})
  },[]);
  
  return (
    <div>
      <header className="navbar">
        <div className="logo">
          <li>
            <img src={companylogo} alt="compnaylogo"></img>
          </li>
          <li>WonNet Jobs</li>
        </div>
        <nav className="nav-links">
          <li className="underline-animation">
            <Link to="/homepg"> Home </Link>{" "}
          </li>
          <li className="underline-animation">
            <Link to="/joblistpg"> Jobs </Link>{" "}
          </li>
          <li className="underline-animation">
            <Link to="/adminjobpg">PostJob</Link>{" "}
          </li>
          <li className="underline-animation">
            <Link to="/aboutpg"> About</Link>{" "}
          </li>
          <li className="underline-animation">
            <Link to="/contactpg">Contact</Link>{" "}
          </li>
          <button className="sign-in">
            <Link to="/signup">Sign Up</Link>
          </button>{" "}
        </nav>
      </header>

      <section className="hero-section">
        <div className="imge"></div>
        <div className="hero-text">
          <div className="hero-text1">
            <h1 className="heading-nav" data-aos="fade-up" data-aos-delay="200">
              Win Your Career<br></br>
              <div className="heading-nav2"> with WonNet Jobs!</div>
            </h1>
          </div>
          <p
            data-aos="fade-up"
            data-aos-delay="400"
            style={{ fontSize: "30px", textAlign: "center", marginTop: "50px" }}
          >
            {" "}
            Welcome to WonNet Jobs, where your journey to work begins!
          </p>{" "}
          <br></br>
          <div className="hero-buttons">
            <button className="try-btn">
              {" "}
              <Link to="/joblistpg">Search a job</Link>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
export default AdminNavbar


