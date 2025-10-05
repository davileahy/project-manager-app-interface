// src/components/ProjectCard.jsx
import { Box, Heading, Text, Flex, Icon, Tag, Badge, Card, CardBody } from '@chakra-ui/react';
import { FaTasks, FaClipboardList } from 'react-icons/fa';
import { Link as RouterLink } from 'react-router-dom';

export function ProjectCard({ project, userRole }) {
    // Cálculo simples de status de tarefas para exibir na Card
    const totalTasks = project.tarefas ? project.tarefas.length : 0;
    const completedTasks = project.tarefas ? project.tarefas.filter(t => t.status === 'Concluída').length : 0;
    const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const statusColor = userRole === 'CLIENTE' ? 'blue' : 'orange';

    return (
        <Card 
            as={RouterLink} 
            to={`/project/${project.id}`} 
            shadow="lg" 
            transition="all 0.2s"
            _hover={{ shadow: "2xl", transform: "translateY(-2px)" }}
            borderRadius="xl"
            bg="white"
        >
            <CardBody>
                <Flex justify="space-between" align="flex-start" mb={3}>
                    <Heading size="md" color="gray.700">
                        {project.titulo}
                    </Heading>
                    <Badge colorScheme={statusColor} p={1} borderRadius="md" textTransform="capitalize">
                        {userRole === 'CLIENTE' ? 'Seu Projeto' : 'Sua Gestão'}
                    </Badge>
                </Flex>
                
                {/* Centralização da Informação: Exibe o andamento */}
                <Flex align="center" mt={3} color="gray.500">
                    <Icon as={FaClipboardList} mr={2} />
                    <Text fontSize="sm" fontWeight="bold">Prazo:</Text>
                    <Text fontSize="sm" ml={1}>
                        {new Date(project.data_prazo).toLocaleDateString()}
                    </Text>
                </Flex>

                <Flex align="center" mt={2} color="gray.500">
                    <Icon as={FaTasks} mr={2} />
                    <Text fontSize="sm" fontWeight="bold">Progresso:</Text>
                    <Text fontSize="sm" ml={1} color={completionPercentage === 100 ? 'green.500' : 'orange.500'}>
                        {completionPercentage}% Concluído ({completedTasks}/{totalTasks} Tarefas)
                    </Text>
                </Flex>
            </CardBody>
        </Card>
    );
}