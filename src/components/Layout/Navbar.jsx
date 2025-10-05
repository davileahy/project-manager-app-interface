// src/components/Layout/Navbar.jsx
import { Button, Flex, Heading, Text, Box } from '@chakra-ui/react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

export default function Navbar({ handleLogout, userRole }) {
    return (
        <Flex 
            as="header" 
            p={4} 
            bg="white" 
            boxShadow="md" 
            justify="space-between" 
            align="center"
        >
            <Flex align="center">
                <Heading 
                    size="md" 
                    color="orange.500" 
                    letterSpacing="tight" 
                    as={RouterLink}
                    to="/"
                >
                    Project Manager MVP 
                    <Text as="span" fontSize="sm" color="gray.500" ml={2}>
                        ({userRole})
                    </Text>
                </Heading>
                {/* Futuramente, links de navegação aqui (Ex: /arquivos, /mensagens) */}
            </Flex>
            
            <Button 
                onClick={handleLogout} 
                colorScheme="red" 
                variant="outline" 
                size={{ base: "sm", md: "md" }}
            >
                Sair
            </Button>
        </Flex>
    );
}