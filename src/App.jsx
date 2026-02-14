import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Memories from "./pages/Memories";
import Question from "./pages/Question";
import Celebration from "./pages/Celebration";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/question" element={<Question />} />
        <Route path="/celebration" element={<Celebration />} />
      </Routes>
    </BrowserRouter>
  );
}
