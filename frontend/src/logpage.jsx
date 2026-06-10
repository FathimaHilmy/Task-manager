import { useState, useHistory } from "react";
import { Navigate } from "react-router-dom";
import Tasks from "./tasks.jsx";

function Log() {
  const [islog, setislog] = useState(true);
  const [signupData, setSignupData] = useState({
    email: "",
    password: "",
  });
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const onsignup = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });
      const result = await response.json();
      console.log(result);
      if (!response.ok) {
        alert("signupfailed");
      } else {
        alert("Signup successful!");
      }
      setSignupData({ email: "", password: "" });
    } catch (error) {
      console.log("Error:", error);
      alert("Signup failed!");
    }
  };

  const onlogin = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });
      const result = await response.json();
      console.log(result);
      if (!response.ok) {
        alert("loginfailed");
      } else {
        alert("login successful!");
        window.location.href = "/tasks";
        localStorage.setItem("token", result.token);
      }
      setLoginData({ email: "", password: "" });
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const handleChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };
  const handlelogChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };
  return (
    <>
      <div className="mcont">
        <div className="container">
          <div className="login">
            <button
              className={islog ? "active" : "inactive"}
              onClick={() => setislog(true)}
            >
              login
            </button>
          </div>
          <div className="signup">
            <button
              className={!islog ? "active" : "inactive"}
              onClick={() => setislog(false)}
            >
              signup
            </button>
          </div>
          {islog ? (
            <div className="formcont">
              <input
                className="form"
                type="email"
                placeholder="email"
                name="email"
                value={loginData.email}
                onChange={handlelogChange}
              />
              <input
                className="form"
                type="password"
                placeholder="password"
                name="password"
                value={loginData.password}
                onChange={handlelogChange}
              />
              <button className="form" onClick={onlogin}>
                login
              </button>
            </div>
          ) : (
            ""
          )}
          {!islog ? (
            <div className="formcont">
              <input
                className="form"
                type="email"
                placeholder="email"
                name="email"
                value={signupData.email}
                onChange={handleChange}
              />
              <input
                className="form"
                type="password"
                placeholder="password"
                name="password"
                value={signupData.password}
                onChange={handleChange}
              />
              <button className="form" onClick={onsignup}>
                signup
              </button>
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
    </>
  );
}

export default Log;
