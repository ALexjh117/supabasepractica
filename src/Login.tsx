import supabase from "./Supabase";
import { useContext, useState } from "react";
import type React from "react";
import { AuthContext } from "./AuthContext";
const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const[error,setError]=useState("")
const[mensaje,setMensaje]=useState("")

const{isAuthenticated}=useContext(AuthContext)

  const logueo = async (e:React.FormEvent) => {
    e.preventDefault()
    const { data,error } = await supabase.auth.signInWithPassword({
      email,
      password,

    });
    console.log(data)
    console.log(error)
    if(error){
      setError("credenciales invalidas ")
      setMensaje("")
    }
    else{
      setError("");
      setMensaje("Bienvenido "+ data.user.email)
    
    if(isAuthenticated){
      console.log("estas authenticado?",isAuthenticated)
    }
  };
  }
  return(
    <div>
        <form onSubmit={logueo}>
            <input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
             <input placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
              {error&& <p>{error}</p>}
          {mensaje&& <p>{mensaje}</p>}
             <button type="submit"></button>


        </form>
    </div>
  )
};

export default Login