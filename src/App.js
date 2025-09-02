import "./App.css";
import { Routes, Route } from "react-router-dom";
import Form from "./component/Form.jsx";
import Signup from "./component/Signup.jsx";
import Navbar from "./component/Navbar.jsx";
import Handle from "./component/Handle.jsx";
import Home from "./component/Home.jsx";
import Learning from "./component/Learning.jsx";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/sign-up" element={<Signup />} />
        <Route path="/form" element={<Form />} />
        <Route path="/handle" element={<Handle />} />
        <Route path="/home" element={<Home />} />
        <Route path="/learning" element={<Learning />} />
      </Routes>
    </div>
  );
}

export default App;
