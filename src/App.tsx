import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";import Login from "./Login";
import Register from "./Register";
import { userAuth } from "./AuthContext";
import Dashboard from "./Dashboard"
const App:React.FC=()=> {
  const[isAuthenticated,user]=userAuth()
  return <>
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}></Route>
      <Route path="/register" element={<Register/>}></Route>
        <Route path="/dash" element={isAuthenticated ?<Dashboard></Dashboard>:<Login></Login>}/>
        

      
    
    </Routes>
    </BrowserRouter>

  </>;
}

export default App;
