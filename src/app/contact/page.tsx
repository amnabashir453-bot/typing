export default function ContactPage() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "40px", backgroundColor: "#eef5ff" }}>
      <h1 style={{ fontSize: "2.5rem", color: "#003366", textAlign: "center" }}>Contact Us</h1>
      <p style={{ marginTop: "20px", fontSize: "1.2rem", textAlign: "center" }}>
        Have questions? Reach out to us and we’ll be happy to help!
      </p>

      <div style={{ maxWidth: "600px", margin: "30px auto", background: "white", padding: "30px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <form>
          <label style={{ display: "block", marginBottom: "10px", fontWeight: "bold" }}>Name</label>
          <input type="text" style={{ width: "100%", padding: "10px", marginBottom: "20px", borderRadius: "8px", border: "1px solid #ccc" }} />

          <label style={{ display: "block", marginBottom: "10px", fontWeight: "bold" }}>Email</label>
          <input type="email" style={{ width: "100%", padding: "10px", marginBottom: "20px", borderRadius: "8px", border: "1px solid #ccc" }} />

          <label style={{ display: "block", marginBottom: "10px", fontWeight: "bold" }}>Message</label>
          <textarea style={{ width: "100%", padding: "10px", height: "120px", marginBottom: "20px", borderRadius: "8px", border: "1px solid #ccc" }}></textarea>

          <button type="submit" style={{ backgroundColor: "#003366", color: "white", padding: "12px 20px", borderRadius: "8px", border: "none", cursor: "pointer", fontWeight: "bold" }}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
