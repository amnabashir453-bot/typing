export default function AboutPage() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "40px", backgroundColor: "#f9f9f9" }}>
      <h1 style={{ fontSize: "2.5rem", color: "#003366", textAlign: "center" }}>About Us</h1>
      <p style={{ marginTop: "20px", fontSize: "1.2rem", textAlign: "center" }}>
        Local Job Board is a trusted platform that connects job seekers with employers in their city.  
        Our mission is to make job hunting simple, fast, and effective.  
      </p>
      <img
        src="/about-team.jpg"
        alt="About Team"
        style={{ display: "block", margin: "30px auto", borderRadius: "12px", width: "70%", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
      />
    </div>
  );
}
