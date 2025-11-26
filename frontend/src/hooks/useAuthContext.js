import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const useAuthContext = () => {
  const context = useContext(AuthContext);
  

  if (!context) {
    throw Error("useAuthContext must be used inside an AuthsReducer");
  }

  return context;
};

export default useAuthContext;
