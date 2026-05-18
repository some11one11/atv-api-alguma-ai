import axios from 'axios';
import { useEffect, useState } from 'react';

const api = axios.create({
  baseURL: 'http://localhost:3002'
});

export default function Clientes() {
  const [error, setError] = useState('');
  const [items, setItems] = useState([]);
  const [id, setId] = useState('');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get('/clientes');
        setItems(response.data);
      } catch (error) {
        console.error('Erro ao carregar clientes', error);
        setError('Erro ao carregar os clientes ☕');
      }
    }
    carregarDados();
  }, []);

  async function criarCliente() {
    if (!nome || !email) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    try {
      const novoCliente = { nome, email };
      const response = await api.post('/clientes', novoCliente);
      setItems(prev => [...prev, response.data]);
      limparFormulario();
    } catch (error) {
      setError('Erro ao cadastrar cliente');
    }
  }

  async function atualizarCliente() {
    try {
      if (!id) {
        setError('Selecione um cliente para editar');
        return;
      }
      const clienteAtualizado = { nome, email };
      const response = await api.put(`/clientes/${id}`, clienteAtualizado);
      
      setItems(prev => prev.map(cliente => 
        String(cliente.id) === String(id) ? response.data : cliente
      ));
      
      limparFormulario();
    } catch (error) {
      setError('Erro ao atualizar cliente');
    }
  }

  function handleDeletarCliente(id) {
    api.delete(`/clientes/${id}`)
      .then(() => {
        setItems(prev => prev.filter(cliente => String(cliente.id) !== String(id)));
        setError('');
        if (id === id) limparFormulario();
      })
      .catch(() => setError('Erro ao remover cliente'));
  }

  function handleEditarCliente(cliente) {
    setId(cliente.id);
    setNome(cliente.nome);
    setEmail(cliente.email);
    setError('');
  }

  function limparFormulario() {
    setId('');
    setNome('');
    setEmail('');
    setError('');
  }

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-800 antialiased py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Moderno */}
        <header className="flex items-center gap-4 mb-12 pb-6 border-b border-stone-200/60">
          <div className="w-12 h-12 bg-amber-900 rounded-xl flex items-center justify-center text-2xl shadow-sm text-amber-50">
            ☕
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-stone-900">
              Gestão de Clientes
            </h1>
            <p className="text-sm text-stone-500 font-medium">Aroma & Sabor Café • Painel Administrativo</p>
          </div>
        </header>


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
         
          <div className="lg:sticky lg:top-8 bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-stone-900 mb-6 flex items-center gap-2">
              {id ? '✏️ Editar Registro' : '✨ Novo Cliente'}
            </h2>

            <div className="space-y-4">
              {id && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-400 mb-1">ID Selecionado</label>
                  <input
                    type="text"
                    value={`#${id}`}
                    disabled
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-500 text-sm font-mono cursor-not-allowed"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">Nome Completo</label>
                <input
                  type="text"
                  placeholder="Ex: Maria Silva"
                  value={nome}
                  onChange={e => setNome(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all placeholder:text-stone-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1">E-mail corporativo</label>
                <input
                  type="email"
                  placeholder="nome@provedor.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all placeholder:text-stone-400"
                />
              </div>
            </div>

           
            <div className="mt-6 space-y-2">
              {id ? (
                <>
                  <button
                    onClick={atualizarCliente}
                    className="w-full py-3 bg-amber-800 hover:bg-amber-950 text-white font-semibold text-sm rounded-xl shadow-sm transition-all active:scale-[0.99]"
                  >
                    Salvar Alterações
                  </button>
                  <button
                    onClick={limparFormulario}
                    className="w-full py-3 bg-stone-100 hover:bg-stone-200 text-stone-600 font-semibold text-sm rounded-xl transition-all"
                  >
                    Cancelar Edição
                  </button>
                </>
              ) : (
                <button
                  onClick={criarCliente}
                  className="w-full py-3 bg-stone-900 hover:bg-stone-850 text-white font-semibold text-sm rounded-xl shadow-sm transition-all active:scale-[0.99]"
                >
                  Cadastrar Cliente
                </button>
              )}
            </div>

        
            {error && (
              <div className="mt-4 bg-red-50 border border-red-100 text-red-700 px-4 py-3 rounded-xl text-xs font-medium flex items-center gap-2">
                ⚠️ {error}
              </div>
            )}
          </div>

       
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-bold text-stone-900 px-1">
              Clientes Ativos ({items.length})
            </h2>

            {items.length > 0 ? (
              <div className="grid gap-4">
                {items.map(cliente => (
                  <div
                    key={cliente.id}
                    className={`bg-white border rounded-2xl p-5 shadow-2xs transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      String(id) === String(cliente.id) 
                        ? 'border-amber-500 ring-1 ring-amber-500/30 bg-amber-50/10' 
                        : 'border-stone-200 hover:border-stone-300 hover:shadow-xs'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center text-stone-500 text-lg font-semibold flex-shrink-0">
                        {cliente.nome.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-stone-900 truncate">{cliente.nome}</p>
                          <span className="text-[10px] bg-stone-100 text-stone-500 px-1.5 py-0.5 rounded font-mono font-medium">
                            #{cliente.id}
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 truncate mt-0.5 flex items-center gap-1">
                          {cliente.email}
                        </p>
                      </div>
                    </div>

                 
                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        onClick={() => handleEditarCliente(cliente)}
                        className="px-3 py-1.5 hover:bg-stone-100 text-stone-700 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => handleDeletarCliente(cliente.id)}
                        className="px-3 py-1.5 hover:bg-red-50 text-red-600 text-xs font-semibold rounded-lg transition-colors"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center shadow-2xs">
                <div className="text-4xl mb-3 opacity-60">📭</div>
                <p className="text-base font-semibold text-stone-800">Nenhum cliente na lista</p>
                <p className="text-xs text-stone-400 mt-1 max-w-xs mx-auto">
                  Preencha os dados no formulário lateral para incluir novos membros ao clube do café.
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}