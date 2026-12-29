import Header from "./Header.jsx";
import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main className="page">
        <section className="dashboard">
          <h1>NETRA</h1>
          <p>ROBOT MISSION CONTROL</p>

          <div className="dashboard-content">
            <h2>Welcome to NETRA</h2>
            <p>System is ready.</p>
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
