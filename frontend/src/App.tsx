const App = () => {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000";

  return (
    <main className="app-shell">
      <h1>Peer2Peer Protocol</h1>
      <p>Frontend environment is set up and connected to backend API config.</p>
      <p>
        API Base URL: <code>{apiUrl}</code>
      </p>
    </main>
  );
};

export default App;
