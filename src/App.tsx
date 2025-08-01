import './App.css'

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>TerraTech</h1>
            <span>IT Solutions</span>
          </div>
          <nav className="nav">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#products">Products</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>Your Trusted IT Partner</h2>
            <p>Professional IT services and quality computer components for businesses and individuals</p>
            <div className="hero-buttons">
              <button className="btn-primary">Our Services</button>
              <button className="btn-secondary">View Products</button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🌐</div>
              <h3>Website Design</h3>
              <p>Custom, responsive websites tailored to your business needs</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3>App Development</h3>
              <p>Mobile and web applications built with modern technologies</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎨</div>
              <h3>Logo Design</h3>
              <p>Professional brand identity and logo design services</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products">
        <div className="container">
          <h2>Computer Components</h2>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-icon">🖥️</div>
              <h3>CPUs</h3>
              <p>High-performance processors from Intel and AMD</p>
            </div>
            <div className="product-card">
              <div className="product-icon">💾</div>
              <h3>Motherboards</h3>
              <p>Quality motherboards for all your computing needs</p>
            </div>
            <div className="product-card">
              <div className="product-icon">🖱️</div>
              <h3>Peripherals</h3>
              <p>Mice, keyboards, and other computer accessories</p>
            </div>
            <div className="product-card">
              <div className="product-icon">💿</div>
              <h3>Storage</h3>
              <p>SSDs, HDDs, and memory solutions</p>
            </div>
            <div className="product-card">
              <div className="product-icon">🎮</div>
              <h3>Graphics Cards</h3>
              <p>Gaming and professional graphics solutions</p>
            </div>
            <div className="product-card">
              <div className="product-icon">⚡</div>
              <h3>Power Supplies</h3>
              <p>Reliable PSUs for stable system performance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>📧 info@terratech.com</p>
              <p>📞 (555) 123-4567</p>
              <p>📍 123 Tech Street, Digital City</p>
            </div>
            <div className="contact-form">
              <h3>Send us a message</h3>
              <form>
                <input type="text" placeholder="Your Name" required />
                <input type="email" placeholder="Your Email" required />
                <textarea placeholder="Your Message" rows={4} required></textarea>
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 TerraTech. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
