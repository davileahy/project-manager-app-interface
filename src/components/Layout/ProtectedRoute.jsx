// src/components/Layout/ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { getAuthToken } from '../../api/apiService';
import { Spinner, Flex, Box} from '@chakra-ui/react';
import Navbar from '../Layout/Navbar'

// Componente que verifica se o usuário está logado
export default function ProtectedRoute() {
    const token = getAuthToken();
    const isAuthenticated = !!token;
    
    // Simula uma pequena espera para verificar o token, se necessário
    // Para o MVP, assumimos a verificação instantânea no localStorage.
    
    if (!isAuthenticated) {
        // Se não estiver logado, redireciona para a página de login
        return <Navigate to="/login" replace />;
    }

    // Se estiver logado, renderiza a rota filha
    return <Outlet />;
}

// Componente que lida com o Navbar e Logout em páginas protegidas
export function MainLayout({ handleLogout, userRole }) {
    // Componente simples de Navbar para o layout principal
    return (
        <Box minH="100vh" bg="gray.50">
            <Navbar handleLogout={handleLogout} userRole={userRole} />
            <Box p={{ base: 4, md: 8 }}>
                {/* Aqui será injetada a página (DashboardPage, ProjectPage, etc.) */}
                <Outlet /> 
            </Box>
        </Box>
    );
}