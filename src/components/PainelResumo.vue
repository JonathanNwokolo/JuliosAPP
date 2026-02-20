<template>
  <div id="painelResumo">
    <div class="saldo-principal">
      <div class="saldo-header">
        <span class="saldo-label">Saldo Atual</span>
        <span class="saldo-badge" :class="dinheiroEmCaixa >= 0 ? 'positivo' : 'negativo'">
          {{ dinheiroEmCaixa >= 0 ? 'Positivo' : 'Negativo' }}
        </span>
      </div>
      <span class="saldo-valor" :class="dinheiroEmCaixa >= 0 ? 'entrada' : 'gasto'">
        R$ {{ Math.abs(dinheiroEmCaixa).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}
      </span>
    </div>

    <div class="cards-resumo">
      <div class="card-resumo entrada">
        <div class="card-icon">↑</div>
        <div class="card-content">
          <span class="card-label">Entradas</span>
          <span class="card-valor">R$ {{ totalEntradas.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</span>
        </div>
      </div>
      <div class="card-resumo gasto">
        <div class="card-icon">↓</div>
        <div class="card-content">
          <span class="card-label">Gastos</span>
          <span class="card-valor">R$ {{ totalGastos.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) }}</span>
        </div>
      </div>
    </div>

    <GraficoComportamento />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import GraficoComportamento from "./graficoComportamento.vue";

export default {
  name: "PainelResumo",
  components: {
    GraficoComportamento
  },
  computed: {
    ...mapGetters(["dinheiroEmCaixa", "totalEntradas", "totalGastos"])
  }
};
</script>

<style scoped>
#painelResumo {
  flex: 1;
  background-color: var(--cor-card);
  border-radius: var(--border-radius);
  padding: 25px;
  box-shadow: var(--sombra-card);
}

.saldo-principal {
  text-align: center;
  padding: 30px 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: var(--border-radius);
  margin-bottom: 25px;
}

.saldo-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 15px;
}

.saldo-label {
  font-size: 1.1rem;
  color: var(--cor-texto-secundario);
  font-weight: 500;
}

.saldo-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.saldo-badge.positivo {
  background: var(--cor-entrada-bg);
  color: var(--cor-entrada);
}

.saldo-badge.negativo {
  background: var(--cor-gasto-bg);
  color: var(--cor-gasto);
}

.saldo-valor {
  font-size: 2.8rem;
  font-weight: 700;
  letter-spacing: -1px;
}

.saldo-valor.entrada {
  color: var(--cor-entrada);
}

.saldo-valor.gasto {
  color: var(--cor-gasto);
}

.cards-resumo {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
}

.card-resumo {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  border-radius: 12px;
  transition: var(--transition);
}

.card-resumo:hover {
  transform: translateY(-3px);
  box-shadow: var(--sombra-card-hover);
}

.card-resumo.entrada {
  background: var(--cor-entrada-bg);
}

.card-resumo.gasto {
  background: var(--cor-gasto-bg);
}

.card-icon {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
}

.card-resumo.entrada .card-icon {
  background: var(--cor-entrada);
  color: white;
}

.card-resumo.gasto .card-icon {
  background: var(--cor-gasto);
  color: white;
}

.card-content {
  display: flex;
  flex-direction: column;
}

.card-label {
  font-size: 0.85rem;
  color: var(--cor-texto-secundario);
  margin-bottom: 4px;
}

.card-valor {
  font-size: 1.3rem;
  font-weight: 700;
}

.card-resumo.entrada .card-valor {
  color: var(--cor-entrada);
}

.card-resumo.gasto .card-valor {
  color: var(--cor-gasto);
}

@media (max-width: 600px) {
  .cards-resumo {
    flex-direction: column;
  }

  .saldo-valor {
    font-size: 2rem;
  }
}
</style>