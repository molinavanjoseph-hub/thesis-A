import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import image from "../assets/DSC00831_0.jpg";

const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
        }

        .container {
          width: 100vw;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f3f4f6;
          padding: 20px;
        }

        .card {
          width: 100%;
          max-width: 900px;
          display: flex;
          background: #ffffff;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .left {
          flex: 1;
        }

        .left img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .right {
          flex: 1;
          padding: 50px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .back-btn {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          padding: 10px 14px;
          margin-bottom: 20px;
          background: #ffffff;
          color: #6b7280;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .back-btn:hover {
          background: #f3f4f6;
          border-color: #2563eb;
          color: #2563eb;
          transform: translateY(-1px);
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .row {
          display: flex;
          gap: 12px;
        }

        .field {
          position: relative;
          width: 100%;
        }

        .field input {
          width: 100%;
          padding: 14px 10px 6px;
          border-radius: 6px;
          border: 1px solid #d1d5db;
          color: black;
          background: #ffffff;
          outline: none;
          font-size: 14px;
        }

        .field label {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 14px;
          color: #6b7280;
          background: #ffffff;
          padding: 0 4px;
          pointer-events: none;
          transition: 0.2s ease;
        }

        .field input:focus + label,
        .field input:not(:placeholder-shown) + label {
          top: -6px;
          font-size: 12px;
          color: #2563eb;
        }

        .rules {
          font-size: 13px;
          color: #374151;
        }

        .button {
          padding: 12px;
          background: #2563eb;
          color: #ffffff;
          border: none;
          border-radius: 6px;
          font-weight: bold;
          cursor: pointer;
        }

        .login {
          text-align: center;
          font-size: 14px;
          color: black;
        }

        .login span {
          color: #2563eb;
          font-weight: bold;
          cursor: pointer;
        }

        .login span:hover {
          color: green;
        }
      `}</style>

      <Navbar />

      <div className="container">
        <div className="card">
          <div className="left">
            <img src={image} alt="Register" />
          </div>

          <div className="right">
            <div
              className="back-btn"
              onClick={() => navigate("/")}
            >
              ← Back to Role Selection
            </div>

            <form className="form">
              <div className="row">
                <div className="field">
                  <input placeholder=" " />
                  <label>Username</label>
                </div>

                <div className="field">
                  <input placeholder=" " />
                  <label>Email</label>
                </div>
              </div>

              <div className="field">
                <input type="password" placeholder=" " />
                <label>Password</label>
              </div>

              <div className="field">
                <input type="password" placeholder=" " />
                <label>Confirm Password</label>
              </div>

              <div className="rules">
                <strong>Password must:</strong>
                <ul>
                  <li>At least 8 characters</li>
                  <li>Contain one uppercase letter</li>
                  <li>Contain one number</li>
                  <li>Contain one special character</li>
                </ul>
              </div>

              <button className="button">Register</button>

              <p className="login">
                Already signed in?{" "}
                <span onClick={() => navigate("/login")}>
                  Login here
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;
