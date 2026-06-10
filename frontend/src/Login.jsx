import { useState } from "react";
import axios from "axios";

const API =
  "https://your-backend.onrender.com";

function Login({ setLoggedIn }) {
  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const submitHandler = async e => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${API}/login`,
        {
          username,
          password
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      setLoggedIn(true);
    } catch {
      setError("Invalid Credentials");
    }
  };

  return (
    <div className="container">
      <form
        className="card"
        onSubmit={submitHandler}
      >
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e =>
            setUsername(e.target.value)
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e =>
            setPassword(e.target.value)
          }
          required
        />

        <button type="submit">
          Login
        </button>

        <p className="error">{error}</p>
      </form>
    </div>
  );
}

export default Login;