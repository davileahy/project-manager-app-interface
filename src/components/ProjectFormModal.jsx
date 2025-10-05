// src/components/ProjectFormModal.jsx
import {
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Input,
  useToast,
  Select,
  VStack,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import { createProject } from "../api/apiService";

// Mock de Clientes para o MVP (Baseado no seu setup do backend)
// Em um sistema real, você buscaria essa lista do endpoint GET /users
const MOCK_CLIENTS = [
  { id: "client_1", nome: "Cliente Mock (cliente@mvp.com)" },
  // Adicione mais clientes mockados se precisar testar a atribuição
];

export function ProjectFormModal({ isOpen, onClose, onProjectCreated }) {
  const toast = useToast();
  const [formData, setFormData] = useState({
    titulo: "",
    data_prazo: "",
    id_cliente: MOCK_CLIENTS[0].id, // Pre-seleciona o cliente mock
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Verifica se os campos estão preenchidos
    if (!formData.titulo || !formData.data_prazo || !formData.id_cliente) {
      toast({ title: "Preenchimento obrigatório", status: "error" });
      setIsSubmitting(false);
      return;
    }

    try {
      // Chamada POST /projects (O Backend garante que apenas Contratados criem)
      await createProject(formData);

      toast({
        title: "Projeto Criado!",
        description: `"${formData.titulo}" foi iniciado e está em sua gestão.`,
        status: "success",
        duration: 3000,
      });

      onProjectCreated(); // Dispara a recarga da lista na Dashboard
      onClose(); // Fecha o modal
      setFormData({
        titulo: "",
        data_prazo: "",
        id_cliente: MOCK_CLIENTS[0].id,
      }); // Reseta o formulário
    } catch (error) {
      console.error("Erro ao criar projeto:", error);
      const detail =
        error.response?.data?.detail || "Verifique a conexão ou as permissões.";
      toast({
        title: "Erro de Criação",
        description: detail,
        status: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent as="form" onSubmit={handleSubmit}>
        <ModalHeader>Criar Novo Projeto (CRUD)</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4}>
            <FormControl isRequired>
              <FormLabel>Título do Projeto</FormLabel>
              <Input
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
                placeholder="Ex: Redesign do Website da Empresa X"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Data Limite (Prazo)</FormLabel>
              <Input
                type="date"
                name="data_prazo"
                value={formData.data_prazo}
                onChange={handleChange}
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Cliente Responsável</FormLabel>
              {/* Usamos o Select para atribuir o Cliente ao projeto (Heurística de Centralização) */}
              <Select
                name="id_cliente"
                value={formData.id_cliente}
                onChange={handleChange}
              >
                {MOCK_CLIENTS.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.nome}
                  </option>
                ))}
              </Select>
              <Text fontSize="xs" color="gray.500" mt={1}>
                O cliente selecionado terá acesso total de leitura
                (Transparência).
              </Text>
            </FormControl>
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onClose}>
            Cancelar
          </Button>
          <Button colorScheme="orange" type="submit" isLoading={isSubmitting}>
            Criar Projeto
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
