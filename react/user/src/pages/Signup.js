import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {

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

    var [name, setName] = useState('');
    var [email, setEmail] = useState('');
    var [password, setPassword] = useState('');
    var [passwordConf, setPasswordConf] = useState('');
    var [errorMessage, setErrorMessage] = useState('');
    var navigate = useNavigate();

    function registerUser(){
        console.log("Button clicked");
        var user = {
            name: name,
            email: email,
            password: password,
            password_confirmation: passwordConf
        }
        axios.post('http://127.0.0.1:8000/userapi/signup/',user).then(response=>{
            setErrorMessage('');
            navigate('/login');
        }).catch(error=>{
            if(error.response.data.errors){
                setErrorMessage(Object.values(error.response.data.errors).join(' '));
            }else{
                setErrorMessage('Failed to connect to api');
            }
        })
    }
  return (
    <div style={containerStyle}>

      <div style={boxStyle}>

        <h1 style={{
          marginBottom: "20px",
          fontSize: "32px",
          fontWeight: "bold",
          color: "#ffffff"
        }}>
          Create Account
        </h1>
        {errorMessage?<div className="alert alert-danger">{errorMessage}</div>:''}
        <form>

          <input
            type="text"
            placeholder="Enter Username"
            style={inputStyle}
            value={name}
            onChange={(e)=>setName(e.target.value)}/>

          <input
            type="email"
            placeholder="Enter Email"
            style={inputStyle}
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            style={inputStyle}
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm Password"
            style={inputStyle}
            value={passwordConf}
            onChange={(e)=>setPasswordConf(e.target.value)}
          />

          <button type="button" style={buttonStyle}
            onClick={registerUser}>
            Signup
        </button>

        </form>
        <div style={{ marginTop: "25px" }}>
          <p style={{ color: "#d1d5db" }}>
            Already have an account?{" "}
            <a
              href="/login"
              style={{
                color: "#60a5fa",
                textDecoration: "none",
                fontWeight: "bold"
              }}
            >
              Login
            </a>
          </p>
        </div>
      </div>

    </div>
  );
}

export default Signup;