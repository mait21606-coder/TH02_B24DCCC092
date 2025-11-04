import { Routes, Route, Link } from "react-router-dom";
import Weather from "./components/Weather";
import Students from "./components/Students";
import News from "./components/News";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Ứng dụng React TypeScript</h1>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/" style={{ marginRight: 10 }}>Thời tiết</Link>
        <Link to="/students" style={{ marginRight: 10 }}>Sinh viên</Link>
        <Link to="/news">Tin tức</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Weather />} />
        <Route path="/students/*" element={<Students />} />
        <Route path="/news" element={<News />} />
      </Routes>
    </div>
  );
}

export default App;
