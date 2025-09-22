import React, { useState, useEffect } from 'react';
import './Loginpage.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Loginpage() {
  
  const [loginas, setLoginas] = useState("USER");
  const [usermail, setMail] = useState('');
  const [userpswd, setPswd] = useState('');
  const [error, setError] = useState('');

  const [adminCode, setAdminCode] = useState('');
  const [adminAttempts, setAdminAttempts] = useState(0);
  const [adminLockTime, setAdminLockTime] = useState(0);
  const navigate=useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);


  useEffect(() => {
    let timer;
    if (adminLockTime > 0) {
      timer = setInterval(() => {
        setAdminLockTime(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [adminLockTime]);

  const handleSubmitForm = (e) => {
    e.preventDefault();

  
    if (loginas === "ADMIN") {
      if (adminLockTime > 0) {
        setError(`Admin locked. Try again in ${adminLockTime} seconds.`);
        return;
      }
      if (
  usermail === "admin@gmail.com" &&
  userpswd.trim() === "123" &&
  adminCode === "123"
) {
  setAdminAttempts(0);
  setError("");
  toast.success("Admin logged in!");
  setTimeout(() => navigate("/adminmaing"), 1500);
  return;
}

       else {
        const newAdminAttempts = adminAttempts + 1;
        setAdminAttempts(newAdminAttempts);

        if (newAdminAttempts >= 3) {
          setError("Too many wrong Admin attempts. Locked for 10 seconds.");
          setAdminLockTime(10);
          setAdminAttempts(0);
        } else {
          setError(`Wrong Admin credentials. Attempt ${newAdminAttempts} of 3.`);
      
        }
        return;
      }
    }

  
    if (usermail === "user@gmail.com" && userpswd === "user123") {
  setError("");
  toast.success("User logged in!");
  setTimeout(() => navigate("/homepg"), 1500);
} else {
  setError("Incorrect user credentials.");
}};

  const isAdminLocked = loginas === "ADMIN" && adminLockTime > 0;

  return (
    <div className="main-BOX">
      <div className="login-card">
        <h2 data-aos="fade-right" className="icon-logo">
          <i className="fa-solid fa-user"></i>
        </h2>

        <div className="role-theme" data-aos="fade-right" data-aos-delay="200">
          <button
            className={`role-butn ${loginas === "ADMIN" ? "selected" : ""}`}
            onClick={() => {
              setLoginas("ADMIN");
            }}
          >
            ADMIN
          </button>

          <button
            className={`role-butn ${loginas === "USER" ? "selected" : ""}`}
            onClick={() => {
              setLoginas("USER");
            }}
          >
            USER
          </button>
        </div>

        <form onSubmit={handleSubmitForm} className="main-container">
          <div>
            <i
              className="fas fa-envelope"
              data-aos="fade-right"
              data-aos-delay="200"
            ></i>
            <input
              data-aos="fade-left"
              data-aos-delay="400"
              className="user-box"
              type="email"
              value={usermail}
              placeholder="Enter your E-Mail"
              onChange={(e) => setMail(e.target.value)}
              disabled={isAdminLocked}
              required
            />
          </div>

          <div>
            <i
              className="fas fa-lock"
              data-aos="fade-left"
              data-aos-delay="600"
            ></i>
            <input
              data-aos="fade-right"
              data-aos-delay="800"
              className="user-box"
              type="password"
              value={userpswd}
              placeholder="Enter your Password"
              onChange={(e) => setPswd(e.target.value)}
              disabled={isAdminLocked}
              required
            />
          </div>

          {loginas === "ADMIN" && (
            <div>
              <i
                className="fas fa-key"
                data-aos="fade-right"
                data-aos-delay="1000"
              ></i>
              <input
                className="user-box"
                type="text"
                value={adminCode}
                placeholder="Enter Admin Code"
                onChange={(e) => setAdminCode(e.target.value)}
                disabled={isAdminLocked}
                required
              />
            </div>
          )}

          {isAdminLocked && (
            <p
              style={{
                color: "red",
                fontSize: "18px",
              }}
            >
              Try again after {adminLockTime} seconds
            </p>
          )}

          <button className="siginbtn" disabled={isAdminLocked}>
            LOGIN
          </button>
          {loginas === "USER" && (
            <p>
              <Link to="/signup">Create a new account</Link>
            </p>
          )}
          {error && (
            <p
              style={{
                color: "red",
                fontSize: "18px",
              }}
            >
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Loginpage;
