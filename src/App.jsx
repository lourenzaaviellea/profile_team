import { BrowserRouter, Routes, Route } from "react-router-dom";
import Atisha from "./pages/Aviellea";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/lourenza-aviellea" element={<Atisha />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;