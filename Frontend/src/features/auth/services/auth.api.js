import axios from "axios";
//to avoid repetition we create an instance of api
const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});
export async function register(username, email, password) {
  try {
    const response = await api.post("/api/auth/register", {
      username,
      email,
      password,
    });
    const data = await response.data;
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function login(email, password) {
  try {
    const response = await api.post("/api/auth/login", {
      email,
      password,
    });
    const data = await response.data;
    console.log("this is response data ", data);
    return data;
  } catch (err) {
    console.log(err);
    return err;
  }
}

export async function logout() {
  try {
    const response = await api.get("/api/auth/logout");
    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function getMe() {
  try {
    const response = await api.get("/api/auth/get-me");
    const data = await response.data;
    return data;
  } catch (err) {
    console.log(err);
  }
}
