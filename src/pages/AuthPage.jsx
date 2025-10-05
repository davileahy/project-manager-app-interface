// src/pages/AuthPage.jsx
import { Box, Button, Heading, VStack, useToast, Icon, SimpleGrid, Text } from '@chakra-ui/react';
import { FaUserTie, FaUser } from 'react-icons/fa';
import { login } from '../api/apiService';
import { useNavigate } from 'react-router-dom';

export default function AuthPage({ handleAuthSuccess }) {
    const toast = useToast();
    const navigate = useNavigate();

    const CLIENTE_EMAIL = 'cliente@mvp.com';
    const CONTRATADO_EMAIL = 'contratado@mvp.com';

    const handleLogin = async (email) => {
        try {
            const role = await login(email); 
            
            toast({
                title: 'Sucesso!',
                description: `Login realizado como ${role}. Redirecionando...`,
                status: 'success',
                duration: 1500,
                isClosable: true,
            });

            handleAuthSuccess(role); 
            navigate('/'); // Redireciona para o Dashboard principal
        } catch (error) {
            console.error('Erro de login:', error);
            toast({
                title: 'Erro de Conexão/Autenticação',
                description: 'Verifique se o seu Backend FastAPI está rodando em http://127.0.0.1:8000.',
                status: 'error',
                duration: 6000,
                isClosable: true,
            });
        }
    };

    return (
        <VStack 
            spacing={8} 
            p={10} 
            maxW={{ base: "90%", md: "500px" }} 
            mx="auto" 
            mt="10vh" 
            boxShadow="2xl" 
            borderRadius="lg" 
            bg="white"
        >
            <Heading size="lg" color="orange.600">Project Manager MVP</Heading>
            <Text fontSize="md" color="gray.600">Escolha o perfil para demonstrar o fluxo de permissões.</Text>
            
            <SimpleGrid columns={2} spacing={4} w="100%">
                {/* Login CONTRATADO */}
                <Button 
                    h="120px" w="100%" colorScheme="orange" variant="solid" flexDirection="column"
                    onClick={() => handleLogin(CONTRATADO_EMAIL)}
                >
                    <Icon as={FaUserTie} w={6} h={6} mb={2} />
                    <Text fontWeight="bold">Contratado</Text>
                    <Text fontSize="sm">Gerenciamento (CRUD)</Text>
                </Button>

                {/* Login CLIENTE */}
                <Button 
                    h="120px" w="100%" colorScheme="blue" variant="outline" flexDirection="column"
                    onClick={() => handleLogin(CLIENTE_EMAIL)}
                >
                    <Icon as={FaUser} w={6} h={6} mb={2} />
                    <Text fontWeight="bold">Cliente</Text>
                    <Text fontSize="sm">Acompanhamento (Leitura)</Text>
                </Button>
            </SimpleGrid>
        </VStack>
    );
}