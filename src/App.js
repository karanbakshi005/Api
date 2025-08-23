import logo from "./logo.svg";
import "./App.css";
import LoginForm from "./component/Form.jsx";
import Signup from "./component/Signup.jsx";

function App() {
  return <div className="App">
    <LoginForm/>
    <Signup/>
  </div>;
}

export default App;
