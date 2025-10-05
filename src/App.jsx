// src/App.jsx (FINAL)
import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import { getAuthToken, clearAuth } from "./api/apiService";
import { Spinner, Flex, useToast } from "@chakra-ui/react";

// Pages e Componentes
import NotFoundPage from "./pages/NotFoundPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";

import ProtectedRoute, { MainLayout } from "./components/Layout/ProtectedRoute";

// Componente Wrapper para lidar com a lógica de estado e Router
function AppWrapper() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const token = getAuthToken();
    const role = localStorage.getItem("userRole");
    if (token && role) {
      setIsAuthenticated(true);
      setUserRole(role);
    }
    setIsLoading(false);
  }, []);

  const handleAuthSuccess = (role) => {
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    clearAuth();
    setIsAuthenticated(false);
    setUserRole(null);
    toast({
      title: "Desconectado",
      status: "info",
      duration: 2000,
      isClosable: true,
    });
    navigate("/login");
  };

  if (isLoading) {
    return (
      <Flex h="100vh" justify="center" align="center">
        <Spinner size="xl" color="orange.500" />
      </Flex>
    );
  }

  return (
    <Routes>
      {/* Rota de Login (Página de acesso) */}
      <Route
        path="/login"
        element={<AuthPage handleAuthSuccess={handleAuthSuccess} />}
      />

      {/* Rotas Protegidas (Exigem Login) */}
      <Route element={<ProtectedRoute />}>
        {/* Layout principal que inclui o Navbar */}
        <Route
          element={
            <MainLayout handleLogout={handleLogout} userRole={userRole} />
          }
        >
          <Route path="/" element={<DashboardPage userRole={userRole} />} />
          {/* Futuramente: Rota de detalhe do projeto */}
          <Route
            path="/project/:id"
            element={<ProjectDetailPage userRole={userRole} />}
          />
        </Route>
      </Route>

      {/* Redirecionamento padrão */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

// O componente App.jsx final apenas provê o Router
export default function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}
