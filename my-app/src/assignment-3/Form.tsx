import { useEffect, useRef } from "react";
import "./Styles/form.css";

const Form: React.FC = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="form-container">
      <form className="form">
        <h2>Create Account</h2>
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter UserID"
          className="form-input"
        />
        <input
          type="password"
          placeholder="Enter password"
          className="form-input"
        />
        <input
          type="password"
          placeholder="Re-Enter password"
          className="form-input"
        />
        <button type="submit" className="form-btn">
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Form;
