// src/components/PostList.jsx
import { Box, Text, VStack, Spinner, Alert, AlertIcon, Heading, Divider, Icon } from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { getPostsByProject } from '../api/apiService';
import { FaClock } from 'react-icons/fa';

export function PostList({ projectId }) {
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                // O Backend garante que apenas participantes do projeto vejam
                const response = await getPostsByProject(projectId);
                setPosts(response.data);
            } catch (err) {
                setError("Erro ao carregar a linha do tempo. Tente novamente.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchPosts();
    }, [projectId]);

    if (isLoading) {
        return <Spinner size="md" />;
    }

    if (error) {
         return <Alert status='error'><AlertIcon />{error}</Alert>;
    }

    if (posts.length === 0) {
        return <Text color="gray.500">Nenhuma atualização na linha do tempo ainda.</Text>;
    }
    
    // Demonstração da Transparência: Linha do tempo visível
    return (
        <VStack spacing={6} align="stretch">
            {posts.map(post => (
                <Box key={post.id} p={5} shadow="md" borderWidth="1px" borderRadius="lg" bg="white">
                    <Flex justify="space-between" align="center" mb={2}>
                        <Heading size="md" color="gray.700">{post.titulo}</Heading>
                        <Text fontSize="sm" color="gray.500">
                            <Icon as={FaClock} mr={1} />
                            {new Date(post.data_criacao).toLocaleString()}
                        </Text>
                    </Flex>
                    <Text mb={3}>{post.conteudo}</Text>
                    <Divider />
                    <Text fontSize="xs" color="orange.500" mt={2}>Criado por: {post.id_criador} (Contratado)</Text>
                </Box>
            ))}
        </VStack>
    );
}