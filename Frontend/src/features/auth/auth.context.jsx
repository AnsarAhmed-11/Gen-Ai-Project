//import context
import { createContext, useState } from "react";
//create context
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState("");
  const [err, setError] = useState("");
  const [loading, setLoading] = useState(true);
  //provide context to children
  return (
    <AuthContext.Provider
      value={{ user, setLoading, setUser, loading, err, setError }}
    >
      {children}
    </AuthContext.Provider>
  );
};
