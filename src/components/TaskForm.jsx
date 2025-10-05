// src/components/TaskForm.jsx
import { useState } from 'react';
import { FormControl, FormLabel, Input, Button, useToast, VStack, Text } from '@chakra-ui/react';
import { createTask } from '../api/apiService';

export function TaskForm({ projectId, onTaskCreated }) {
    const toast = useToast();
    const [formData, setFormData] = useState({
        descricao: '',
        data_prazo: '',
        id_responsavel: 'client_1', // Mock: Atribuir diretamente ao cliente de teste
        status: 'Pendente'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            // O backend verificará se o usuário logado é Contratado antes de criar
            await createTask(projectId, formData);
            toast({ title: 'Tarefa Criada!', description: 'Notificação Ativa acionada no Backend.', status: 'success' });
            onTaskCreated(); // Recarrega os dados do projeto
            setFormData({ descricao: '', data_prazo: '', id_responsavel: 'client_1', status: 'Pendente' }); // Limpa o form
        } catch (error) {
            toast({ title: 'Erro na Criação', description: 'Verifique as permissões ou dados.', status: 'error' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <VStack as="form" onSubmit={handleSubmit} spacing={3} align="stretch">
            <FormControl isRequired>
                <FormLabel>Descrição da Tarefa</FormLabel>
                <Input name="descricao" value={formData.descricao} onChange={handleChange} />
            </FormControl>
            <FormControl isRequired>
                <FormLabel>Data Limite</FormLabel>
                <Input type="date" name="data_prazo" value={formData.data_prazo} onChange={handleChange} />
            </FormControl>
            <Text fontSize="sm" color="gray.500">
                Responsável Atribuído: Cliente Mock (ID: client_1)
            </Text>
            
            <Button 
                type="submit" 
                colorScheme="orange" 
                isLoading={isSubmitting}
            >
                Atribuir Tarefa
            </Button>
        </VStack>
    );
}