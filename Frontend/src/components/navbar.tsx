import React from "react";
import logo from "../assets/hirexable.png";
const navStyles = {
  navbar: {
    width: "100%",
    height: "70px",
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 40px",
    borderBottom: "1px solid #e5e7eb",
  } as React.CSSProperties,

  left: {
    display: "flex",
    alignItems: "center",
  } as React.CSSProperties,

  logo: {
    height: "40px",
    width: "auto",
    cursor: "pointer",
  } as React.CSSProperties,

  right: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  } as React.CSSProperties,

  link: {
    color: "#111827",
    fontSize: "14px",
    cursor: "pointer",
  } as React.CSSProperties,

  loginBtn: {
    backgroundColor: "#16a34a",
    color: "#ffffff",
    padding: "8px 14px",
    borderRadius: "6px",
    fontSize: "14px",
    cursor: "pointer",
  } as React.CSSProperties,

  createBtn: {
    border: "1px solid #16a34a",
    color: "#16a34a",
    padding: "8px 14px",
    borderRadius: "6px",
    fontSize: "14px",
    cursor: "pointer",
  } as React.CSSProperties,
};

const RegisterPage = () => {
  return (
    <>
      {/* NAVBAR */}
 <nav style={navStyles.navbar}>
  <div style={navStyles.left}>
    <img src={logo} alt="Logo" style={navStyles.logo} />
  </div>

  <div style={navStyles.right}>
    <span style={navStyles.link}>Home</span>
    <span style={navStyles.link}>About Us</span>
    <span style={navStyles.link}>Contact Us</span>
    <span style={navStyles.link}>Policy</span>
    <span style={navStyles.link}>Careers</span>



  </div>
</nav>


      {/* YOUR REGISTER CONTENT BELOW */}
      <div>
        {/* register form / card here */}
      </div>
    </>
  );
};

export default RegisterPage;
