export default function Aviellea() {
  return (
    <div style={{
      fontFamily: "Poppins, sans-serif",
      background: "linear-gradient(to right, #667eea, #764ba2)",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px"
    }}>
      <div style={{
        background: "white",
        padding: "30px",
        borderRadius: "15px",
        width: "350px",
        textAlign: "center",
        boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
      }}>
        
        <img 
          src="/villea.jpeg"
          alt="profile"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            border: "4px solid #667eea",
            objectFit: "cover",
            marginBottom: "15px"
          }}
        />

        <h2>Atisha Andien Lourenza Aviellea</h2>
        <p style={{ color: "gray" }}>
          Teknologi Informasi | T2F
        </p>

        <p>📍 Lampung</p>

        <hr style={{ margin: "15px 0" }} />

        {/* DESKRIPSI */}
        <h3>Deskripsi</h3>
<p style={{ fontSize: "14px", color: "#555", textAlign: "justify" }}>
  Saya adalah mahasiswa Program Studi Teknologi Informasi yang memiliki
  minat besar dalam bidang pengembangan web dan desain antarmuka pengguna.
  Saya tertarik untuk mempelajari bagaimana sebuah aplikasi dapat dibangun
  secara efektif, mulai dari tampilan hingga fungsionalitasnya. Saya memiliki
  kemampuan dasar dalam HTML, CSS, dan JavaScript, serta sedang mempelajari
  framework modern seperti React JS untuk meningkatkan kemampuan saya dalam
  membuat aplikasi web interaktif. Selain itu, saya juga memiliki ketertarikan
  dalam UI/UX design untuk menciptakan tampilan yang menarik dan mudah digunakan.
  Saya senang belajar hal baru, mampu bekerja secara mandiri maupun dalam tim,
  serta berkomitmen untuk terus mengembangkan keterampilan saya di dunia teknologi
  informasi agar dapat menjadi seorang developer yang profesional di masa depan.
</p>

        <hr style={{ margin: "15px 0" }} />

        {/* KEAHLIAN */}
        <h3>Keahlian</h3>
        <ul style={{
          listStyle: "none",
          padding: 0,
          fontSize: "14px"
        }}>
          <li>💻 HTML, CSS, JavaScript</li>
          <li>⚛️ React JS (Dasar)</li>
          <li>🎨 UI/UX Design</li>
          <li>🛠️ Git & GitHub</li>
        </ul>

        <hr style={{ margin: "15px 0" }} />

        <p>📧 shavilea85@gmail.com</p>

        <div style={{ marginTop: "15px" }}>
          <a href="https://github.com/lourenzaaviellea" target="_blank">
            <button style={btnStyle}>GitHub</button>
          </a>

          <a href="https://instagram.com/shacvla" target="_blank">
            <button style={{ ...btnStyle, background: "#E1306C" }}>
              Instagram
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

const btnStyle = {
  margin: "5px",
  padding: "10px 15px",
  border: "none",
  borderRadius: "8px",
  background: "#333",
  color: "white",
  cursor: "pointer",
  transition: "0.3s"
};