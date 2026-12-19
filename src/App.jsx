import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import ParticlesBackground from "./components/ParticlesBackground";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Success from "./pages/Success";

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ParticlesBackground />
        <BrowserRouter>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "var(--glass-bg-elevated)",
                color: "var(--heading)",
                border: "1px solid var(--glass-border)",
                backdropFilter: "blur(20px) saturate(165%)",
                WebkitBackdropFilter: "blur(20px) saturate(165%)",
                boxShadow: "var(--glass-highlight), var(--glass-shadow)",
                borderRadius: "1rem",
              },
              success: {
                iconTheme: {
                  primary: "var(--accent-secondary)",
                  secondary: "var(--bg-primary)",
                },
              },
              error: {
                iconTheme: {
                  primary: "#F43F5E",
                  secondary: "#FFFFFF",
                },
              },
            }}
          />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/success" element={<Success />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
