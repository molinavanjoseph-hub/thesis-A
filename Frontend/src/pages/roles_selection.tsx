import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import image from "../assets/hirexable.png";

import Logo  from "../assets/hirexable.png";

const RoleSelectionPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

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

        .page {
          min-height: 90vh;
          background: #f3f4f6;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .right img {
          width: 50%;
          height:50;
        }

        .card {
          width: 100%;
          max-width: 420px;
          background: #ffffff;
          border-radius: 14px;
          padding: 40px 30px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.1);
          text-align: center;
          animation: fadeIn 0.4s ease;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .loading-wrapper {
          min-height: 220px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .loader {
          width: 40px;
          height: 40px;
          border: 4px solid #e5e7eb;
          border-top: 4px solid #16a34a;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 12px;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .loading-text {
          font-size: 14px;
          color: #374151;
        }

        .title {
          font-size: 28px;
          font-weight: bold;
          color: #111827;
          margin-bottom: 10px;
        }

        .subtitle {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 30px;
        }

        .question {
          font-size: 15px;
          color: #374151;
          margin-bottom: 20px;
        }

        .role-btn {
          width: 100%;
          padding: 14px;
          border-radius: 10px;
          border: none;
          background: #16a34a;
          color: #ffffff;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-bottom: 14px;
        }

        .role-btn:hover {
          background: #152780;
          transform: translateY(-1px);
        }

        .divider {
          margin: 10px 0 20px;
          font-size: 14px;
          color: #9ca3af;
        }

        .login-text {
          font-size: 14px;
          color: #374151;
          margin-top: 10px;
        }

        .login-text span {
          color: #2563eb;
          font-weight: bold;
          cursor: pointer;
        }

        .login-text span:hover {
          color: #1e40af;
        }
      `}</style>

     <Navbar />

      <div className="page">
        <div className="card">
          {loading ? (
            <div className="loading-wrapper">
              <div className="loader"></div>
              <div className="loading-text">
                Preparing registration...
              </div>
            </div>
          ) : (
            <>
               <div className="right">
            <img src={image} alt="Register" />
          </div>
              <div className="title">Welcome!</div>
              <div className="subtitle">
                We’re glad to have you here
              </div>

              <div className="question">
                Which type of user are you?
              </div>

              <button
                className="role-btn"
                onClick={() => navigate("/register/applicant")}
              >
                Applicant
              </button>

              <div className="divider">or</div> 

              <button
                className="role-btn"
                 onClick={() => navigate("/register/employee")
                }
              >
                Employer
              </button>

              <div className="login-text">
                Already have an account?{" "}
                <span onClick={() => navigate("/login")}>
                  Log in
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};
``
export default RoleSelectionPage;
