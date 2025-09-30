import "./App.css";
import { Routes, Route } from "react-router-dom";
import Form from "./component/Form.jsx";
import Signup from "./component/Signup.jsx";
import Navbar from "./component/Navbar.jsx";
import Handle from "./component/Handle.jsx";
import Home from "./component/Home.jsx";
import Learning from "./component/Learning.jsx";
import Basic from "./component/Formik.jsx";
import Axios from "./component/Axios.jsx";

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
        <Route path="/formik" element={<Basic />} />
        <Route path="/axios" element={<Axios />} />
      </Routes>
    </div>
  );
}

export default App;
