// src/api/apiService.js
import axios from 'axios';

// URL base do seu servidor FastAPI local
const API_BASE_URL = 'http://127.0.0.1:8000/api/v1'; 

// --- Configuração de Token e Headers ---

export const setAuthToken = (token) => {
    localStorage.setItem('authToken', token);
};

export const getAuthToken = () => {
    return localStorage.getItem('authToken');
};

export const clearAuth = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole'); // Limpa a role
};

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor: Adiciona o token JWT em TODAS as requisições (Segurança/Autorização)
apiClient.interceptors.request.use(config => {
    const token = getAuthToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// --- Endpoints de Autenticação e Usuário ---

export const login = async (email) => {
    // 1. Garante que os usuários mockados existam no DB SQLite
    try {
        await apiClient.post('/auth/setup-db'); 
    } catch (e) {
        console.warn("Erro ao configurar DB. Pode ignorar se o DB já estiver populado.", e);
    }
    
    // 2. Chama a rota de login do FastAPI
    const response = await apiClient.post('/auth/login', null, { params: { email } });
    
    const { access_token, role } = response.data;
    setAuthToken(access_token);
    localStorage.setItem('userRole', role);
    
    return role;
};

// --- Endpoints de CRUD de Projetos (Centralização e Permissões) ---

// R - Leitura: Filtra projetos por Role (Centralização/Transparência)
export const getProjects = () => {
    return apiClient.get('/projects');
};

// C - Criação: Apenas Contratado
export const createProject = (projectData) => {
    return apiClient.post('/projects/', projectData);
};

// D - Deleção: Apenas Contratado (Gerente)
export const deleteProject = (projectId) => {
    return apiClient.delete(`/projects/${projectId}`);
};

// --- Endpoints de CRUD de Tarefas (Rastreabilidade e Notificação) ---

// C - Criação: Apenas Contratado (necessário id_responsavel, data_prazo, descricao)
export const createTask = (projectId, taskData) => {
    return apiClient.post(`/projects/${projectId}/tasks`, taskData);
};

// U - Atualização: Usado para mudar status (Gatilho da Notificação Ativa no Backend)
export const updateTaskStatus = (taskId, newStatus) => {
    return apiClient.patch(`/projects/tasks/${taskId}`, { status: newStatus });
};

// --- Endpoints de CRUD de Posts (Transparência de Status) ---

// C - Criação: Apenas Contratado
export const createPost = (projectId, postData) => {
    return apiClient.post(`/posts/project/${projectId}`, postData);
};

// R - Leitura: Posts de um projeto (Transparência para Cliente)
export const getPostsByProject = (projectId) => {
    return apiClient.get(`/posts/project/${projectId}`);
};

// R - Leitura: Detalhes do Projeto (Centralização/Transparência)
export const getProjectDetails = (projectId) => {
    return apiClient.get(`/projects/${projectId}`);
};
// --- Endpoints de Usuário/Equipe ---

// C - Convite: Apenas Contratado
export const inviteUser = (inviteData) => {
    return apiClient.post('/users/invite', inviteData);
};

// R - Leitura: Resgata membros de um projeto (para listar a equipe/cliente)
export const getProjectMembers = (projectId) => {
    return apiClient.get(`/users/project/${projectId}`);
};

// R - Leitura: Resgata o próprio perfil
export const getMyProfile = () => {
    return apiClient.get('/users/me');
};