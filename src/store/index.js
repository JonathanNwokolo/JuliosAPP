import { createStore } from 'vuex'

export default createStore({
  state: {
    lancamentos: []
  },
  getters: {
    lancamentos: state => state.lancamentos,
    entradas: state => state.lancamentos.filter(l => l.tipo === 'entrada'),
    gastos: state => state.lancamentos.filter(l => l.tipo === 'gasto'),
    totalEntradas: state => state.lancamentos
      .filter(l => l.tipo === 'entrada')
      .reduce((acc, l) => acc + l.valor, 0),
    totalGastos: state => state.lancamentos
      .filter(l => l.tipo === 'gasto')
      .reduce((acc, l) => acc + l.valor, 0),
    saldoTotal: (state, getters) => getters.totalEntradas - getters.totalGastos,
    dinheiroEmCaixa: (state, getters) => getters.totalEntradas - getters.totalGastos,
    todosLancamentos: state => state.lancamentos.map(l => ({
      ...l,
      valor: l.tipo === 'entrada' ? l.valor : -l.valor
    }))
  },
  mutations: {
    SET_LANCAMENTOS(state, lancamentos) {
      state.lancamentos = lancamentos
    },
    ADD_LANCAMENTO(state, lancamento) {
      state.lancamentos.push(lancamento)
    },
    REMOVE_LANCAMENTO(state, id) {
      state.lancamentos = state.lancamentos.filter(l => l.id !== id)
    }
  },
  actions: {
    adicionarLancamento({ commit }, lancamento) {
      const novoLancamento = {
        ...lancamento,
        id: Date.now()
      }
      commit('ADD_LANCAMENTO', novoLancamento)
    },
    excluirLancamento({ commit }, id) {
      commit('REMOVE_LANCAMENTO', id)
    }
  }
})
