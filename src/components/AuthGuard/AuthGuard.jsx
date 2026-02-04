import { useContext } from "react";
import { AuthContext } from "../../context/Auth.context";
import { Navigate } from "react-router";

export default function AuthGuard({children}) {
  const [token] = useContext(AuthContext);
  if(token){
    return <Navigate to={"/"} />;
  }
  return children;
}
