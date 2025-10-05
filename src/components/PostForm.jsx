// src/components/PostForm.jsx
import { useState } from 'react';
import { FormControl, FormLabel, Input, Textarea, Button, useToast, VStack } from '@chakra-ui/react';
import { createPost } from '../api/apiService';

export function PostForm({ projectId, onPostCreated }) {
    const toast = useToast();
    const [formData, setFormData] = useState({
        titulo: '',
        conteudo: '',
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
            await createPost(projectId, formData);
            toast({ title: 'Post Criado!', description: 'Atualização enviada para a Linha do Tempo.', status: 'success' });
            onPostCreated(); // Recarrega os dados (posts)
            setFormData({ titulo: '', conteudo: '' }); // Limpa o form
        } catch (error) {
            toast({ title: 'Erro na Criação', description: 'Verifique as permissões ou dados.', status: 'error' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <VStack as="form" onSubmit={handleSubmit} spacing={3} align="stretch">
            <FormControl isRequired>
                <FormLabel>Título da Atualização</FormLabel>
                <Input name="titulo" value={formData.titulo} onChange={handleChange} />
            </FormControl>
            <FormControl isRequired>
                <FormLabel>Conteúdo (Visível para o Cliente)</FormLabel>
                <Textarea name="conteudo" value={formData.conteudo} onChange={handleChange} />
            </FormControl>
            
            <Button 
                type="submit" 
                colorScheme="orange" 
                isLoading={isSubmitting}
            >
                Publicar Atualização
            </Button>
        </VStack>
    );
}

