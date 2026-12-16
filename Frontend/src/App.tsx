import { RouterProvider } from "react-router";
import { Toaster } from "react-hot-toast";
import { router } from "./app.routes.jsx";
import "./App.css";
import { AuthProvider } from "./features/auth/auth.context.jsx";
function App() {
  return (
    <>
      <AuthProvider>
        <Toaster position="top-center" />
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  );
}

export default App;
