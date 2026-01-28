import React from "react";
import { styles } from "../styles/register_styles";

const RegisterForm = () => {
  return (
    <div style={styles.right}>
      <h2>Create Account</h2>

      <form style={styles.form}>
        <div style={styles.row}>
          <input placeholder="Username" style={styles.input} />
          <input placeholder="Email" style={styles.input} />
        </div>

        <input
          type="password"
          placeholder="Password"
          style={styles.inputFull}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          style={styles.inputFull}
        />

        <div style={styles.rules}>
          <strong>Password must:</strong>
          <ul>
            <li>At least 8 characters</li>
            <li>Contain one uppercase letter</li>
            <li>Contain one number</li>
            <li>Contain one special character</li>
          </ul>
        </div>

        <button style={styles.button}>Register</button>

        <p style={styles.loginText}>
          Already signed in?{" "}
          <span style={styles.loginLink}>Login here</span>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;
