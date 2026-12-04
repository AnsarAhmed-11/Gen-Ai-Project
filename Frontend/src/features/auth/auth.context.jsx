import { createContext, useState } from "react";
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(true);

  return (
    <AuthContext.Provider value={{ user, setLoading, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
