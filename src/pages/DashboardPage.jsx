// src/pages/DashboardPage.jsx
import {
  Box,
  Heading,
  Text,
  SimpleGrid,
  Spinner,
  Alert,
  AlertIcon,
  Button,
  useDisclosure,
  Flex,
  Icon,
  useToast,
} from "@chakra-ui/react";
import { useState, useEffect, useCallback } from "react";
import { getProjects } from "../api/apiService";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectFormModal } from "../components/ProjectFormModal"; // Novo Import
import { FaLayerGroup, FaPlus } from "react-icons/fa";

export default function DashboardPage({ userRole }) {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  // Hook para controle do Modal de criação (CRUD C)
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  // Função central para buscar projetos (Centralização/Transparência)
  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      // O Backend filtra por userRole aqui!
      const response = await getProjects();
      setProjects(response.data);
      setError(null);
    } catch (err) {
      console.error("Erro ao carregar projetos:", err);
      setError("Não foi possível carregar os projetos. Verifique a API.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  if (isLoading) {
    return (
      <Flex justify="center" align="center" h="50vh">
        <Spinner size="xl" color="orange.500" />
      </Flex>
    );
  }

  if (error) {
    return (
      <Alert status="error">
        <AlertIcon />
        {error}
      </Alert>
    );
  }

  // Demonstra a Heurística de Centralização: Todos os projetos em um só lugar, mas filtrados
  return (
    <Box>
      <Flex justify="space-between" align="center" mb={6}>
        <Flex align="center">
          <Icon as={FaLayerGroup} w={6} h={6} mr={3} color="orange.500" />
          <Heading size="lg">Seus Projetos</Heading>
        </Flex>

        {/* Botão de Criação (Visível Apenas para o Contratado) */}
        {userRole === "CONTRATADO" && (
          <Button colorScheme="orange" leftIcon={<FaPlus />} onClick={onOpen}>
            Criar Novo Projeto
          </Button>
        )}
      </Flex>

      {projects.length === 0 ? (
        <Text fontSize="xl" mt={10} textAlign="center" color="gray.500">
          {userRole === "CLIENTE"
            ? "Você ainda não foi adicionado a nenhum projeto."
            : "Nenhum projeto em sua gestão. Crie o primeiro!"}
        </Text>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              userRole={userRole}
            />
          ))}
        </SimpleGrid>
      )}

      {/* O Modal de Criação (CRUD C) */}
      <ProjectFormModal
        isOpen={isOpen}
        onClose={onClose}
        onProjectCreated={fetchProjects} // Recarrega a lista após criar
      />
    </Box>
  );
}
