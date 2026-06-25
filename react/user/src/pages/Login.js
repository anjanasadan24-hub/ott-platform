import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #312e81, #1e3a8a)",
    fontFamily: "Arial, sans-serif"
  };

  const boxStyle = {
    width: "400px",
    padding: "40px",
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    textAlign: "center",
    color: "#fff"
  };

  const inputStyle = {
    width: "100%",
    padding: "14px",
    marginTop: "18px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.3)",
    backgroundColor: "rgba(255,255,255,0.1)",
    color: "#fff",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box"
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    marginTop: "25px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(90deg, #6366f1, #2563eb)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s"
  };

  function loginUser() {

    const user = {
      email: email,
      password: password
    };

    axios.post("http://127.0.0.1:8000/userapi/login/", user)
      .then(response => {

        console.log("Login Success", response.data);

        localStorage.setItem("token", response.data.token);

        navigate("/home");
      })
      .catch(error => {
        console.log(error);
        setErrorMessage("Invalid email or password");
      });
  }

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>

        <h1
          style={{
            marginBottom: "20px",
            fontSize: "32px",
            fontWeight: "bold",
            color: "#ffffff"
          }}
        >
          Welcome Back
        </h1>

        <p
          style={{
            color: "#d1d5db",
            marginBottom: "20px"
          }}
        >
          Login to continue
        </p>

        {errorMessage && (
          <div
            style={{
              background: "#dc2626",
              color: "#fff",
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "15px"
            }}
          >
            {errorMessage}
          </div>
        )}

        <form onSubmit={(e) => e.preventDefault()}>

          <input
            type="email"
            placeholder="Enter Email"
            style={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            style={inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            style={buttonStyle}
            onClick={loginUser}
            onMouseOver={(e) =>
              (e.target.style.background =
                "linear-gradient(90deg, #4f46e5, #1d4ed8)")
            }
            onMouseOut={(e) =>
              (e.target.style.background =
                "linear-gradient(90deg, #6366f1, #2563eb)")
            }
          >
            Login
          </button>

        </form>

        <div style={{ marginTop: "25px" }}>
          <p style={{ color: "#d1d5db" }}>
            New User?{" "}
            <a
              href="/"
              style={{
                color: "#60a5fa",
                textDecoration: "none",
                fontWeight: "bold"
              }}
            >
              Create Account
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;