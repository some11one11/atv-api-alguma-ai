import axios from 'axios';
import { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:3002';

// Hook para buscar clientes
export function useClientes() {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET todos os clientes
  const fetchClientes = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/clientes`);
      setClientes(response.data);
      setError(null);
    } catch (err) {
      setError('Erro ao buscar clientes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // GET um cliente por ID
  const getClienteById = async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/clientes/${id}`);
      return response.data;
    } catch (err) {
      setError('Erro ao buscar cliente');
      console.error(err);
    }
  };

  // POST criar novo cliente
  const createCliente = async (nome, email) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/clientes`, { nome, email });
      setClientes([...clientes, response.data]);
      return response.data;
    } catch (err) {
      setError('Erro ao criar cliente');
      console.error(err);
    }
  };

  // PUT atualizar cliente
  const updateCliente = async (id, nome, email) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/clientes/${id}`, { nome, email });
      setClientes(clientes.map(c => c.id === id ? response.data : c));
      return response.data;
    } catch (err) {
      setError('Erro ao atualizar cliente');
      console.error(err);
    }
  };

  // DELETE cliente
  const deleteCliente = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/clientes/${id}`);
      setClientes(clientes.filter(c => c.id !== id));
    } catch (err) {
      setError('Erro ao deletar cliente');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  return { clientes, loading, error, getClienteById, createCliente, updateCliente, deleteCliente, fetchClientes };
}

// Hook para gerenciar pedidos
export function usePedidos() {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // GET todos os pedidos
  const fetchPedidos = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/pedidos`);
      setPedidos(response.data);
      setError(null);
    } catch (err) {
      setError('Erro ao buscar pedidos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // POST criar novo pedido
  const createPedido = async (produto, valor, status, cliente_id) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/pedidos`, { 
        produto, 
        valor, 
        status, 
        cliente_id 
      });
      setPedidos([...pedidos, response.data]);
      return response.data;
    } catch (err) {
      setError('Erro ao criar pedido');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPedidos();
  }, []);

  return { pedidos, loading, error, createPedido, fetchPedidos };
}

// Exemplo de componente
export function ClientesPage() {
  const { clientes, loading, error, createCliente, deleteCliente } = useClientes();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCliente(nome, email);
    setNome('');
    setEmail('');
  };

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div>
      <h1>Clientes</h1>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Nome" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Adicionar Cliente</button>
      </form>
      <ul>
        {clientes.map(cliente => (
          <li key={cliente.id}>
            {cliente.nome} - {cliente.email}
            <button onClick={() => deleteCliente(cliente.id)}>Deletar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
