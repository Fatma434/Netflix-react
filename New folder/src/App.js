import "./app.scss";

import Home from "./pages/HomePage/home";
import Register from "./pages/register/Register";
import Watch from "./pages/watch/watch";
import Login from"./pages/Login/Login";


function App() {
  return (
    <div className="App">
      <header className="App-header">
       {/* <Home/> */}
       {/* <Register/> */}
     <Login/>
      </header>
    </div>
  );
}

export default App;
