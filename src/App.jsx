import './App.css';

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        <h1 className="logo">NovaTech</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <h2>Building Digital Solutions</h2>
        <p>Reliable software. Scalable systems. Real impact.</p>
        <a href="#services" className="btn">Get Started</a>
      </section>

      {/* Services */}
      <section className="services" id="services">
        <h2 className="section-title">Our Services</h2>
        <div className="service-grid">
          <div className="service-card">
            <h3>Web Development</h3>
            <p>Modern, responsive, and scalable web applications.</p>
          </div>
          <div className="service-card">
            <h3>Cloud Solutions</h3>
            <p>Secure and optimized cloud infrastructure.</p>
          </div>
          <div className="service-card">
            <h3>DevOps</h3>
            <p>CI/CD pipelines, automation, and monitoring.</p>
          </div>
          <div className="service-card">
            <h3>AI & Analytics</h3>
            <p>Data-driven insights and intelligent systems.</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <h2>About Us</h2>
        <p>
          NovaTech is a technology-driven company focused on delivering
          high-quality digital products. We combine innovation, performance,
          and security to build solutions that scale.
        </p>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <p>Let’s build something great together.</p>

        <form className="contact-form">
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit">Send</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2026 NovaTech Solutions. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
