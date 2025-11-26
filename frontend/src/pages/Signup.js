import { useState } from "react";
import useSignup from "../hooks/useSignup";

const Signup = () => {
  const { signup, isLoading, error } = useSignup();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await signup(email, password);
  };

  return (
    <form className="signup" onSubmit={handleSubmit}>
      <h3>Signup</h3>

      <label>Email address: </label>
      <input
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        autoComplete="email"
      />

      <label>password address: </label>
      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        autoComplete="current-password"
      />

      <button disabled={isLoading}>Signup</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};

export default Signup;
