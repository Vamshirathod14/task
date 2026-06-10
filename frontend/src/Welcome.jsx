function Welcome({ setLoggedIn }) {
  const logout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>
          Welcome to Summership 2026
        </h1>

        <button onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Welcome;