<template>
    <div class="blocoLancamento" :class="tipo">
        <div class="lancamento-indicator">
            <span class="indicator-icon">{{ tipo === 'entrada' ? '↑' : '↓' }}</span>
        </div>

        <div class="lancamento-info">
            <span class="lancamento-descricao">{{ lancamento.descricao }}</span>
            <span class="lancamento-data">
                {{ new Date(lancamento.data).toLocaleDateString("pt-BR", { timeZone: "UTC" }) }}
            </span>
        </div>

        <div class="lancamento-valor-container">
            <span class="lancamento-valor" :class="tipo">
                {{ tipo === 'entrada' ? '+' : '-' }} R$ {{ lancamento.valor.toLocaleString('pt-BR', {
                minimumFractionDigits: 2 }) }}
            </span>
        </div>

        <button @click="excluirLancamento(lancamento.id)" class="btn-remover" title="Remover lançamento">
            <span>×</span>
        </button>
    </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
    name: "BlocoLancamento",
    methods: mapActions(["excluirLancamento"]),
    props: {
        tipo: String,
        lancamento: Object,
    },
};
</script>

<style scoped>
.blocoLancamento {
    display: flex;
    align-items: center;
    gap: 15px;
    background-color: var(--cor-card);
    border-radius: 12px;
    padding: 15px 20px;
    margin-bottom: 12px;
    box-shadow: var(--sombra-card);
    transition: var(--transition);
    border-left: 4px solid transparent;
}

.blocoLancamento:hover {
    transform: translateX(5px);
    box-shadow: var(--sombra-card-hover);
}

.blocoLancamento.entrada {
    border-left-color: var(--cor-entrada);
}

.blocoLancamento.gasto {
    border-left-color: var(--cor-gasto);
}

.lancamento-indicator {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.blocoLancamento.entrada .lancamento-indicator {
    background: var(--cor-entrada-bg);
}

.blocoLancamento.gasto .lancamento-indicator {
    background: var(--cor-gasto-bg);
}

.indicator-icon {
    font-size: 1.2rem;
    font-weight: bold;
}

.blocoLancamento.entrada .indicator-icon {
    color: var(--cor-entrada);
}

.blocoLancamento.gasto .indicator-icon {
    color: var(--cor-gasto);
}

.lancamento-info {
    flex: 1;
    min-width: 0;
}

.lancamento-descricao {
    display: block;
    font-weight: 500;
    color: var(--cor-texto);
    margin-bottom: 4px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.lancamento-data {
    font-size: 0.85rem;
    color: var(--cor-texto-secundario);
}

.lancamento-valor-container {
    flex-shrink: 0;
}

.lancamento-valor {
    font-size: 1.1rem;
    font-weight: 700;
}

.lancamento-valor.entrada {
    color: var(--cor-entrada);
}

.lancamento-valor.gasto {
    color: var(--cor-gasto);
}

.btn-remover {
    width: 32px;
    height: 32px;
    border: none;
    background: #f5f5f5;
    border-radius: 8px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--transition);
    flex-shrink: 0;
}

.btn-remover:hover {
    background: var(--cor-gasto);
    color: white;
}

.btn-remover span {
    font-size: 1.5rem;
    line-height: 1;
}
</style>