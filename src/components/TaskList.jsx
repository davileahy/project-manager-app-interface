// src/components/TaskList.jsx
import { Box, Text, VStack, SimpleGrid, Select, Tag, Divider, Icon, Flex } from '@chakra-ui/react';
import { FaCalendarAlt, FaCheckCircle, FaUser } from 'react-icons/fa';

export function TaskList({ tasks, isContratado, onUpdateStatus }) {
    if (!tasks || tasks.length === 0) {
        return <Text color="gray.500">Nenhuma tarefa registrada neste projeto ainda.</Text>;
    }

    return (
        <VStack spacing={4} align="stretch">
            {tasks.map(task => (
                <Box key={task.id} p={5} shadow="md" borderWidth="1px" borderRadius="lg" bg="gray.50">
                    <Flex justify="space-between" align="flex-start">
                        <Box>
                            <Heading size="sm" mb={2}>{task.descricao}</Heading>
                            <Flex align="center" fontSize="sm" color="gray.600">
                                <Icon as={FaUser} mr={1} />
                                <Text>Responsável: {task.id_responsavel} (ID Mock)</Text>
                            </Flex>
                            <Flex align="center" fontSize="sm" color="gray.600">
                                <Icon as={FaCalendarAlt} mr={1} />
                                <Text>Prazo: {new Date(task.data_prazo).toLocaleDateString()}</Text>
                            </Flex>
                        </Box>

                        {/* Rastreabilidade e Atualização de Status */}
                        <Box minW="150px">
                            <Text fontSize="xs" color="gray.500" mb={1}>Última Atualização:</Text>
                            <Tag 
                                size="sm" 
                                colorScheme={task.status === 'Concluída' ? 'green' : 'red'}
                                mb={2}
                            >
                                {task.status}
                            </Tag>

                            {/* CRUD U: Select de Status (Permissão: Apenas Contratado ou Responsável) */}
                            {(isContratado || task.id_responsavel) && (
                                <Select
                                    size="sm"
                                    value={task.status}
                                    onChange={(e) => onUpdateStatus(task.id, e.target.value)}
                                    isDisabled={!isContratado && userRole !== 'CLIENTE'} // Cliente pode ter a ação de 'Aprovar/Concluir'
                                >
                                    <option value="Pendente">Pendente</option>
                                    <option value="Em Progresso">Em Progresso</option>
                                    <option value="Concluída">Concluída</option>
                                </Select>
                            )}
                        </Box>
                    </Flex>
                    <Text fontSize="xs" color="gray.500" mt={3}>
                        Atualizado em: {new Date(task.data_atualizacao).toLocaleString()}
                    </Text>
                </Box>
            ))}
        </VStack>
    );
}