import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, logout, getMe, register } from "../services/auth.api";
export const useAuth = () => {
  const { user, setUser, loading, setLoading, err, setError } =
    useContext(AuthContext);

  const handleLogin = async (email, password) => {
    setLoading(true);
    try {
      const data = await login(email, password);
      setUser(data);
      return data
    } catch (err) {
      setError(err);
      const message =
        err.response?.data?.message || "Invalid email or password";
      setError(message);
      return err;
    } finally {
      setLoading(false);
    }
  };
  const handleRegister = async (username, email, password) => {
    setLoading(true);
    try {
      const res = await register(username, email, password);
      const data = await res.data;
      setUser(data);
    } catch (err) {
      setError(err);
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  const handleLogout = async () => {
    setLoading(true);
    try {
      useEffect(() => {
        const getAndSetUser = async () => {
          const data = await getMe();
          setUser(data);
          setLoading(false);
        };
        getAndSetUser();
      }, []);
      const data = await logout();
      setUser(null);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const getAndSetUser = async () => {
      const data = await getMe();
      setUser(data);
      setLoading(false);
    };
    getAndSetUser();
  }, []);

  return {
    user,
    handleLogin,
    handleRegister,
    handleLogout,
    loading,
    err,
    setError,
  };
};
