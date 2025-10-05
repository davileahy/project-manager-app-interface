// src/pages/ProjectDetailPage.jsx
import { 
    Box, Heading, Text, SimpleGrid, Spinner, Alert, AlertIcon, 
    VStack, Divider, Tabs, TabList, TabPanels, Tab, TabPanel, 
    Button, useToast, Icon, Flex 
} from '@chakra-ui/react';
import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProjectDetails, updateTaskStatus, createTask, createPost, deleteProject } from '../api/apiService';
import { FaTasks, FaComments, FaTrashAlt, FaPlus } from 'react-icons/fa';
import { TaskList } from '../components/TaskList.jsx'; // Novo sub-componente
import { PostList } from '../components/PostList'; // Novo sub-componente
import { TaskForm } from '../components/TaskForm'; // Novo sub-componente
import { PostForm } from '../components/PostForm'; // Novo sub-componente


export default function ProjectDetailPage({ userRole }) {
    const { id: projectId } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const toast = useToast();
    
    // Função para carregar dados do projeto e garantir a Transparência
    const fetchProjectData = useCallback(async () => {
        setIsLoading(true);
        try {
            // O Backend filtra e garante que só participantes tenham acesso
            const response = await getProjectDetails(projectId);
            setProject(response.data);
            setError(null);
        } catch (err) {
            console.error("Erro ao carregar detalhes do projeto:", err);
            // 403 Forbidden ou 404 Not Found é tratado aqui
            setError("Não foi possível carregar os detalhes do projeto ou acesso negado.");
        } finally {
            setIsLoading(false);
        }
    }, [projectId]);

    useEffect(() => {
        fetchProjectData();
    }, [fetchProjectData]);

    // Lógica para atualização de status (Notificação Ativa/Rastreabilidade)
    const handleUpdateTaskStatus = async (taskId, newStatus) => {
        try {
            await updateTaskStatus(taskId, newStatus);
            toast({
                title: 'Status Atualizado',
                description: 'O status da tarefa foi registrado. O Backend notificou os interessados!',
                status: 'success',
                duration: 3000,
                isClosable: true,
            });
            // Recarrega os dados para atualizar a tela
            fetchProjectData();
        } catch (error) {
            toast({
                title: 'Erro ao Atualizar',
                description: 'Você não tem permissão ou houve um erro no servidor.',
                status: 'error',
                isClosable: true,
            });
        }
    };
    
    // Lógica de deleção de projeto (CRUD D)
    const handleDeleteProject = async () => {
        if (!window.confirm("Tem certeza que deseja DELETAR este projeto? Esta ação é irreversível.")) {
            return;
        }

        try {
            await deleteProject(projectId);
            toast({
                title: 'Projeto Deletado',
                description: 'O projeto e todos os seus dados foram removidos.',
                status: 'warning',
                duration: 3000,
                isClosable: true,
            });
            navigate('/'); // Volta para o Dashboard
        } catch (error) {
            toast({
                title: 'Erro ao Deletar',
                description: 'Apenas o Contratado/Gerente criador pode deletar o projeto.',
                status: 'error',
                isClosable: true,
            });
        }
    };


    if (isLoading) {
        return <Flex justify="center" align="center" h="50vh"><Spinner size="xl" color="orange.500" /></Flex>;
    }

    if (error) {
         return <Alert status='error'><AlertIcon />{error}</Alert>;
    }
    
    // Define se o usuário é o Contratado (tem acesso a CRUD)
    const isContratado = userRole === 'CONTRATADO';
    
    return (
        <Box>
            <Flex justify="space-between" align="center" mb={6}>
                <Heading size="xl" color="gray.700">{project.titulo}</Heading>
                
                {/* CRUD D: Deleção disponível apenas para Contratado */}
                {isContratado && (
                    <Button 
                        colorScheme="red" 
                        variant="ghost" 
                        leftIcon={<FaTrashAlt />}
                        onClick={handleDeleteProject}
                        size="sm"
                    >
                        Deletar Projeto
                    </Button>
                )}
            </Flex>
            
            <Text fontSize="md" color="gray.600" mb={4}>
                **Prazo:** {new Date(project.data_prazo).toLocaleDateString()}
            </Text>

            <Divider my={6} />
            
            {/* Tabs para Organizar Tarefas e Linha do Tempo (Centralização/Transparência) */}
            <Tabs variant="enclosed" colorScheme="orange">
                <TabList>
                    <Tab><Icon as={FaTasks} mr={2} /> Tarefas e Acompanhamento</Tab>
                    <Tab><Icon as={FaComments} mr={2} /> Linha do Tempo / Posts</Tab>
                </TabList>

                <TabPanels bg="white" p={6} shadow="lg" borderRadius="lg">
                    {/* Painel 1: Tarefas (Transparência de Status e Rastreabilidade) */}
                    <TabPanel>
                        <VStack spacing={8} align="stretch">
                            {/* CRUD C: Formulário de Criação de Tarefa (Apenas Contratado) */}
                            {isContratado && (
                                <Box p={4} border="1px" borderColor="gray.200" borderRadius="md">
                                    <Heading size="md" mb={3}>
                                        <Icon as={FaPlus} mr={2} color="orange.500" /> Criar Nova Tarefa
                                    </Heading>
                                    <TaskForm projectId={projectId} onTaskCreated={fetchProjectData} />
                                </Box>
                            )}
                            
                            <Heading size="lg" pt={4} borderTop="1px solid" borderColor="gray.100">
                                Status Atual das Tarefas
                            </Heading>
                            <TaskList 
                                tasks={project.tarefas} 
                                isContratado={isContratado} 
                                onUpdateStatus={handleUpdateTaskStatus}
                            />
                        </VStack>
                    </TabPanel>

                    {/* Painel 2: Posts (Transparência de Status) */}
                    <TabPanel>
                        <VStack spacing={8} align="stretch">
                            {/* CRUD C: Formulário de Criação de Post (Apenas Contratado) */}
                            {isContratado && (
                                <Box p={4} border="1px" borderColor="gray.200" borderRadius="md">
                                    <Heading size="md" mb={3}>
                                        <Icon as={FaPlus} mr={2} color="orange.500" /> Nova Atualização para o Cliente
                                    </Heading>
                                    <PostForm projectId={projectId} onPostCreated={fetchProjectData} />
                                </Box>
                            )}

                            <Heading size="lg" pt={4} borderTop="1px solid" borderColor="gray.100">
                                Linha do Tempo
                            </Heading>
                            {/* PostList: Cliente pode ver posts e garantir a Transparência */}
                            <PostList projectId={projectId} />
                        </VStack>
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </Box>
    );
}