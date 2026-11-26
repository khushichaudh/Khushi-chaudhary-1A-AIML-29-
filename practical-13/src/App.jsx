
import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2 className="logo">Khushi.</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="home">
        <h1>Khushi Chaudhary</h1>
        <h2>Welcome to My Portfolio</h2>
        <p>
          Hello! I am a Computer Application graduate
          and an MCA AI/ML student.
        </p>
      </section>
    </div>
  );
}

export default App;
