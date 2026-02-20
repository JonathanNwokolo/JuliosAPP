<template>
    <div id="painelLancamento">
        <div id="formularioLancamento">
            <h2 class="form-title">Novo Lançamento</h2>
            <form @submit.prevent="lancar">
                <div class="tipo-selector">
                    <label class="tipo-option" :class="{ active: tipo === 'entrada', entrada: tipo === 'entrada' }">
                        <input type="radio" name="tipo" value="entrada" v-model="tipo">
                        <span class="tipo-icon">↑</span>
                        <span class="tipo-label">Entrada</span>
                    </label>
                    <label class="tipo-option" :class="{ active: tipo === 'gasto', gasto: tipo === 'gasto' }">
                        <input type="radio" name="tipo" value="gasto" v-model="tipo">
                        <span class="tipo-icon">↓</span>
                        <span class="tipo-label">Saída</span>
                    </label>
                </div>

                <div class="form-group">
                    <label for="valor">Valor (R$)</label>
                    <div class="input-wrapper valor-input">
                        <span class="input-prefix">R$</span>
                        <input type="number" name="valor" id="valor" v-model.number="valor" step="0.01" min="0"
                            placeholder="0,00">
                    </div>
                </div>

                <div class="form-group">
                    <label for="descricao">Descrição</label>
                    <input type="text" name="descricao" id="descricao" v-model="descricao"
                        placeholder="Ex: Salário, Conta de luz...">
                </div>

                <div class="form-group">
                    <label for="data">Data</label>
                    <input type="date" name="data" id="data" v-model="data">
                </div>

                <button type="submit" class="btn-lancar">
                    <span class="btn-icon">+</span>
                    Adicionar Lançamento
                </button>
            </form>
        </div>

        <div id="areaLancamentos">
            <h3 class="lista-title" v-if="lancamentos.length > 0">
                Últimos Lançamentos
                <span class="contador">{{ lancamentos.length }}</span>
            </h3>
            <div class="lista-vazia" v-if="lancamentos.length === 0">
                <span class="emoji">📝</span>
                <p>Nenhum lançamento ainda</p>
                <small>Adicione seu primeiro lançamento acima</small>
            </div>
            <transition-group name="fade" tag="div">
                <BlocoLancamento v-for="lancamento in lancamentosOrdenados" :key="lancamento.id" :tipo="lancamento.tipo"
                    :lancamento="lancamento" />
            </transition-group>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import BlocoLancamento from './blocoLancamento.vue'

export default {
    name: 'PainelLancamentos',
    components: { BlocoLancamento },
    data() {
        return {
            tipo: 'entrada',
            valor: null,
            descricao: '',
            data: ''
        }
    },
    computed: {
        ...mapGetters(['lancamentos']),
        lancamentosOrdenados() {
            return [...this.lancamentos].sort((a, b) => new Date(b.data) - new Date(a.data))
        }
    },
    methods: {
        ...mapActions(['adicionarLancamento']),
        lancar() {
            if (!this.valor || !this.descricao || !this.data) {
                alert('Preencha todos os campos!')
                return
            }
            this.adicionarLancamento({
                tipo: this.tipo,
                valor: this.valor,
                descricao: this.descricao,
                data: this.data
            })
            this.valor = null
            this.descricao = ''
            this.data = ''
            this.tipo = 'entrada'
        }
    }
}
</script>

<style scoped>
#painelLancamento {
    width: 40%;
    min-width: 350px;
}

#formularioLancamento {
    background-color: var(--cor-card);
    border-radius: var(--border-radius);
    padding: 25px;
    box-shadow: var(--sombra-card);
}

.form-title {
    margin: 0 0 25px 0;
    font-size: 1.3rem;
    color: var(--cor-texto);
    font-weight: 600;
}

.tipo-selector {
    display: flex;
    gap: 15px;
    margin-bottom: 25px;
}

.tipo-option {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px 15px;
    border: 2px solid #e0e0e0;
    border-radius: 12px;
    cursor: pointer;
    transition: var(--transition);
    background: #fafafa;
}

.tipo-option input {
    display: none;
}

.tipo-option:hover {
    border-color: #ccc;
    background: #f5f5f5;
}

.tipo-option.active.entrada {
    border-color: var(--cor-entrada);
    background: var(--cor-entrada-bg);
}

.tipo-option.active.gasto {
    border-color: var(--cor-gasto);
    background: var(--cor-gasto-bg);
}

.tipo-icon {
    font-size: 1.8rem;
    margin-bottom: 8px;
    transition: var(--transition);
}

.tipo-option.active.entrada .tipo-icon {
    color: var(--cor-entrada);
}

.tipo-option.active.gasto .tipo-icon {
    color: var(--cor-gasto);
}

.tipo-label {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--cor-texto-secundario);
}

.tipo-option.active .tipo-label {
    color: var(--cor-texto);
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;
    margin-bottom: 8px;
    font-size: 0.9rem;
    font-weight: 500;
    color: var(--cor-texto-secundario);
}

.form-group input {
    width: 100%;
    height: 48px;
    padding: 0 15px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-family: inherit;
    font-size: 1rem;
    transition: var(--transition);
    background: #fafafa;
}

.form-group input:focus {
    outline: none;
    border-color: var(--cor-destaque);
    background: white;
    box-shadow: 0 0 0 4px rgba(83, 51, 237, 0.1);
}

.form-group input::placeholder {
    color: #bbb;
}

.input-wrapper {
    position: relative;
}

.input-wrapper .input-prefix {
    position: absolute;
    left: 15px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--cor-texto-secundario);
    font-weight: 500;
}

.valor-input input {
    padding-left: 45px;
}

.btn-lancar {
    width: 100%;
    height: 52px;
    background: linear-gradient(135deg, var(--cor-destaque) 0%, #7c5ce7 100%);
    border: none;
    border-radius: 12px;
    color: white;
    font-family: inherit;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 10px;
}

.btn-lancar:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(83, 51, 237, 0.3);
}

.btn-lancar:active {
    transform: translateY(-1px);
}

.btn-icon {
    font-size: 1.3rem;
    font-weight: 300;
}

#areaLancamentos {
    margin-top: 30px;
}

.lista-title {
    font-size: 1rem;
    color: var(--cor-texto-secundario);
    margin: 0 0 15px 0;
    display: flex;
    align-items: center;
    gap: 10px;
}

.contador {
    background: var(--cor-destaque);
    color: white;
    padding: 2px 10px;
    border-radius: 20px;
    font-size: 0.8rem;
}

.lista-vazia {
    text-align: center;
    padding: 40px 20px;
    background: var(--cor-card);
    border-radius: var(--border-radius);
    box-shadow: var(--sombra-card);
}

.lista-vazia .emoji {
    font-size: 3rem;
    display: block;
    margin-bottom: 15px;
}

.lista-vazia p {
    margin: 0;
    color: var(--cor-texto);
    font-weight: 500;
}

.lista-vazia small {
    color: var(--cor-texto-secundario);
}

.fade-enter-active,
.fade-leave-active {
    transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateX(-20px);
}

@media (max-width: 900px) {
    #painelLancamento {
        width: 100%;
        min-width: auto;
    }
}
</style>