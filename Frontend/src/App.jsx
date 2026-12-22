import { RouterProvider } from "react-router";
import { Toaster } from "react-hot-toast";
import { router } from "./app.routes.jsx";
import "./App.css";
import { AuthProvider } from "./features/auth/auth.context.jsx";
import { InterviewProvider } from "./features/interview/interview.context.jsx";
import { Toaster as Toaster2 } from "@/components/ui/sonner"
function App() {
  return (
    <>
      <AuthProvider>
        <InterviewProvider>
          <Toaster position="top-center" />
          <Toaster2 position="top-center" richColors/>
          <RouterProvider router={router} />
        </InterviewProvider>
      </AuthProvider>
    </>
  );
}

export default App;
