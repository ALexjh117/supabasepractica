import { useState } from "react";
import supabase from "./Supabase";

const Register: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [estrato, setEstrato] = useState("");
  const [rol, setRol] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const enviardatos = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          nombre,
          estrato,
          rol,
        },
      },
    });
    if(error){
      setError(error.message)
      setMensaje("")
    }else{
      setError("")
      setMensaje("usuario Registrado, Revisa el Correo")
      console.log("usuario:", JSON.stringify(data.user, null, 2))

    }
  };

  return (
    <>
      <div>
        <form onSubmit={enviardatos}>
          <input
            placeholder="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <input
            type="email"
            placeholder="correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            placeholder="estrato"
            value={estrato}
            onChange={(e) => setEstrato(e.target.value)}
          />
          <input
            placeholder="rol"
            value={rol}
            onChange={(e) => setRol(e.target.value)}
          />
          {error&& <p>{error}</p>}
          {mensaje&& <p>{mensaje}</p>}
          <button type="submit">aceptar</button>
        </form>
      </div>
    </>
  );
};
export default Register;
