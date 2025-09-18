export default function HomePage() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f5f8ff", color: "#222" }}>
      {/* Header */}
      <header style={{ 
        padding: "20px 40px", 
        backgroundColor: "#003366", 
        color: "white", 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center" 
      }}>
        
        {/* Left Side Logo/Title */}
        <h1 style={{ fontSize: "1.8rem", fontWeight: "bold" }}>Local Job Board</h1>
        
        {/* Right Side Navigation */}
        <nav>
          <a href="/about" style={{ 
            margin: "0 15px", 
            color: "white", 
            fontWeight: "bold", 
            textDecoration: "none" 
          }}>About</a>

          <a href="/contact" style={{ 
            margin: "0 15px", 
            color: "white", 
            fontWeight: "bold", 
            textDecoration: "none" 
          }}>Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{ textAlign: "center", padding: "50px 20px" }}>
        <h2 style={{ fontSize: "2rem", color: "#003366" }}>Find Your Dream Job Locally</h2>
        <p style={{ fontSize: "1.2rem", marginTop: "10px" }}>
          Explore job opportunities in your city. Fast, easy, and reliable.
        </p>
        <img
          src="/job-search.jpg"
          alt="Job Search"
          style={{ width: "60%", borderRadius: "12px", marginTop: "20px", boxShadow: "0 4px 10px rgba(0,0,0,0.2)" }}
        />
      </section>

      {/* Featured Jobs */}
      <section style={{ padding: "40px 20px", backgroundColor: "#e6f0ff" }}>
        <h2 style={{ textAlign: "center", fontSize: "2rem", color: "#003366" }}>Featured Jobs</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", marginTop: "30px" }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <h3 style={{ color: "#003366" }}>Software Engineer</h3>
            <p>Company: Tech Solutions</p>
            <p>Location: Lahore</p>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <h3 style={{ color: "#003366" }}>Graphic Designer</h3>
            <p>Company: Creative Studio</p>
            <p>Location: Karachi</p>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <h3 style={{ color: "#003366" }}>Marketing Executive</h3>
            <p>Company: Biz Growth</p>
            <p>Location: Islamabad</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "20px", textAlign: "center", backgroundColor: "#003366", color: "white", marginTop: "40px" }}>
        <p>© 2025 Local Job Board | All Rights Reserved</p>
      </footer>
    </div>
  );
}
