import axios from 'axios';
import { useEffect, useState } from 'react';

const api = axios.create({
  baseURL: 'http://localhost:3002'
});

export default function Pedidos() {
  const [error, setError] = useState('');
  const [items, setItems] = useState([]);
  const [statusFiltro, setStatusFiltro] = useState('');

  const [pedido, setPedido] = useState({
    id: '',
    produto: '',
    valor: '',
    status: '',
    cliente_id: '',
    cliente_nome: ''
  });

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get('/pedidos');
        setItems(response.data);
      } catch (error) {
        console.error('Erro ao carregar pedidos:', error);
        setError('Erro ao carregar os pedidos ☕');
      }
    }
    carregarDados();
  }, []); // Removido dependências desnecessárias

  async function criarPedido() {
    try {
      const response = await api.post('/pedidos', {
        produto: pedido.produto,
        valor: pedido.valor,
        status: pedido.status,
        cliente_id: pedido.cliente_id
      });
      setItems(prev => [...prev, response.data]);
      limparFormulario();
    } catch (error) {
      console.error(error);
      setError('Erro ao criar pedido');
    }
  }

  async function atualizarPedido() {
    try {
      const pedidoAtualizado = {
        produto: pedido.produto,
        valor: pedido.valor,
        status: pedido.status,
        cliente_id: pedido.cliente_id
      };

      const response = await api.put(`/pedidos/${pedido.id}`, pedidoAtualizado);

      setItems(prev => prev.map(item =>
        String(item.id) === String(pedido.id) ? response.data : item
      ));
      limparFormulario();
    } catch (error) {
      console.error(error);
      setError('Erro ao atualizar pedido');
    }
  }

  function handleCriarPedido() {
    if (!pedido.produto || !pedido.valor || !pedido.cliente_id) {
      setError('Preencha os campos obrigatórios');
      return;
    }
    criarPedido();
  }

  function handleAtualizarPedido() {
    if (!pedido.id) {
      setError('Selecione um pedido para atualizar');
      return;
    }
    if (!pedido.produto || !pedido.valor || !pedido.cliente_id) {
      setError('Preencha os campos obrigatórios');
      return;
    }
    atualizarPedido();
  }

  function limparFormulario() {
    setPedido({ id: '', produto: '', valor: '', status: '', cliente_id: '', cliente_nome: '' });
    setError('');
  }

  const itensFiltrados = items.filter(item => {
    if (!statusFiltro) return true;
    return item.status === statusFiltro;
  });

  // Cores por status
  const statusStyles = {
    pendente: 'bg-amber-100 text-amber-800 border-amber-300',
    pago: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    concluído: 'bg-blue-100 text-blue-800 border-blue-300',
    cancelado: 'bg-red-100 text-red-700 border-red-300'
  };

  return (
    <div className="min-h-screen bg-[#f9f5f0] py-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 bg-amber-900 rounded-2xl flex items-center justify-center text-4xl shadow-md">
            🧾
          </div>
          <div>
            <h1 className="text-5xl font-bold text-amber-950 tracking-tight">
              Meus Pedidos
            </h1>
            <p className="text-amber-700 mt-1 text-lg">Cafeteria • Aroma &amp; Sabor</p>
          </div>
        </div>

        {/* Filtro por Status */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-amber-700 font-medium mb-2">Filtrar por status</p>
            <select
              value={statusFiltro}
              onChange={(e) => setStatusFiltro(e.target.value)}
              className="px-6 py-3 bg-white border border-amber-200 rounded-2xl focus:outline-none focus:border-amber-600 text-amber-800 font-medium"
            >
              <option value="">Todos os pedidos</option>
              <option value="pendente">Pendente</option>
              <option value="pago">Pago</option>
              <option value="concluído">Concluído</option>
              <option value="cancelado">Cancelado</option>
            </select>
          </div>

          <div className="text-sm text-amber-600">
            {itensFiltrados.length} pedido{itensFiltrados.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Lista de Pedidos */}
        <div className="grid gap-6 mb-12">
          {itensFiltrados.length > 0 ? (
            itensFiltrados.map(item => (
              <div
                key={item.id}
                className="bg-white border border-amber-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-amber-600 text-sm font-medium">Produto</p>
                    <p className="text-xl font-semibold text-amber-950 mt-1">{item.produto}</p>
                  </div>

                  <div>
                    <p className="text-amber-600 text-sm font-medium">Valor</p>
                    <p className="text-2xl font-bold text-emerald-700 mt-1">
                      R$ {parseFloat(item.valor).toFixed(2)}
                    </p>
                  </div>

                  <div>
                    <p className="text-amber-600 text-sm font-medium mb-1">Status</p>
                    <span className={`inline-block px-5 py-2 rounded-2xl text-sm font-semibold border ${statusStyles[item.status] || 'bg-gray-100'}`}>
                      {item.status === 'concluído' ? '✅ Concluído' :
                       item.status === 'pago' ? '💰 Pago' :
                       item.status === 'pendente' ? '⏳ Pendente' : '❌ Cancelado'}
                    </span>
                  </div>

                  <div>
                    <p className="text-amber-600 text-sm font-medium">Cliente</p>
                    <p className="text-lg font-semibold text-amber-950 mt-1">
                      {item.cliente_nome || 'Cliente não informado'}
                    </p>
                    <p className="text-sm text-amber-600">ID: {item.cliente_id}</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-amber-100 flex justify-between items-center">
                  <p className="text-xs text-amber-500">Pedido #{item.id}</p>
                  <button
                    onClick={() => setPedido({
                      id: item.id,
                      produto: item.produto,
                      valor: item.valor,
                      status: item.status,
                      cliente_id: item.cliente_id,
                      cliente_nome: item.cliente_nome || ''
                    })}
                    className="px-6 py-3 bg-amber-800 hover:bg-amber-900 text-white rounded-2xl font-medium transition-colors flex items-center gap-2"
                  >
                    ✏️ Editar Pedido
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white border border-amber-200 rounded-3xl p-16 text-center">
              <div className="text-6xl mb-6">📋</div>
              <p className="text-2xl text-amber-800">Nenhum pedido encontrado</p>
              <p className="text-amber-600 mt-2">Crie um novo pedido abaixo</p>
            </div>
          )}
        </div>

        {/* Formulário */}
        <div className="bg-white border border-amber-300 rounded-3xl p-10 shadow-lg">
          <h2 className="text-3xl font-bold text-amber-950 mb-8 flex items-center gap-3">
            {pedido.id ? `✏️ Editando Pedido #${pedido.id}` : '🛒 Novo Pedido'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-amber-700 font-medium mb-2">Produto</label>
              <input
                type="text"
                placeholder="Ex: Cappuccino Duplo"
                value={pedido.produto}
                onChange={(e) => setPedido({ ...pedido, produto: e.target.value })}
                className="w-full px-5 py-4 border border-amber-200 rounded-2xl focus:outline-none focus:border-amber-600"
              />
            </div>

            <div>
              <label className="block text-amber-700 font-medium mb-2">Valor (R$)</label>
              <input
                type="number"
                step="0.01"
                placeholder="12.90"
                value={pedido.valor}
                onChange={(e) => setPedido({ ...pedido, valor: e.target.value })}
                className="w-full px-5 py-4 border border-amber-200 rounded-2xl focus:outline-none focus:border-amber-600"
              />
            </div>

            <div>
              <label className="block text-amber-700 font-medium mb-2">ID do Cliente</label>
              <input
                type="text"
                placeholder="ID do cliente"
                value={pedido.cliente_id}
                onChange={(e) => setPedido({ ...pedido, cliente_id: e.target.value })}
                className="w-full px-5 py-4 border border-amber-200 rounded-2xl focus:outline-none focus:border-amber-600"
              />
            </div>

            <div>
              <label className="block text-amber-700 font-medium mb-2">Status</label>
              <select
                value={pedido.status}
                onChange={(e) => setPedido({ ...pedido, status: e.target.value })}
                className="w-full px-5 py-4 border border-amber-200 rounded-2xl focus:outline-none focus:border-amber-600 bg-white"
              >
                <option value="">Selecione o status</option>
                <option value="pendente">Pendente</option>
                <option value="pago">Pago</option>
                <option value="concluído">Concluído</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4 mt-10">
            <button
              onClick={handleCriarPedido}
              className="flex-1 py-5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-lg rounded-2xl transition-all active:scale-[0.98]"
            >
              Criar Novo Pedido
            </button>

            <button
              onClick={handleAtualizarPedido}
              className="flex-1 py-5 bg-amber-700 hover:bg-amber-800 text-white font-bold text-lg rounded-2xl transition-all active:scale-[0.98]"
            >
              Atualizar Pedido
            </button>

            {pedido.id && (
              <button
                onClick={limparFormulario}
                className="px-8 py-5 bg-gray-500 hover:bg-gray-600 text-white font-bold text-lg rounded-2xl transition-all"
              >
                Cancelar
              </button>
            )}
          </div>
        </div>

 
        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl font-medium">
            {error}
          </div>
        )}
      </div>
    </div>
  );
}