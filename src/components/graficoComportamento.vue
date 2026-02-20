<template>
    <div class="grafico-container">
        <div class="grafico-header">
            <h3>📈 Evolução do Saldo</h3>
            <span v-if="todosLancamentos.length > 0" class="grafico-info">
                {{ todosLancamentos.length }} lançamento(s)
            </span>
        </div>
        <div class="grafico-wrapper">
            <canvas ref="grafico"></canvas>
        </div>
        <div v-if="todosLancamentos.length === 0" class="sem-dados">
            <span class="sem-dados-icon">📊</span>
            <p>Aguardando dados</p>
            <small>O gráfico aparecerá após adicionar lançamentos</small>
        </div>
    </div>
</template>

<script>
import { mapGetters } from "vuex";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

export default {
    name: "GraficoComportamento",
    data() {
        return {
            chartInstance: null
        };
    },
    computed: {
        ...mapGetters(["todosLancamentos"])
    },
    methods: {
        renderizarGrafico() {
            const canvas = this.$refs.grafico;
            if (!canvas || this.todosLancamentos.length === 0) return;

            if (this.chartInstance) {
                this.chartInstance.destroy();
            }

            let lancamentos = [...this.todosLancamentos];
            lancamentos.sort((a, b) => new Date(a.data) - new Date(b.data));

            let valorEmCaixa = 0;
            let datas = [];
            let valores = [];

            lancamentos.forEach((lancamento) => {
                const dataFormatada = new Date(lancamento.data).toLocaleDateString(
                    "pt-BR",
                    { timeZone: "UTC" }
                );
                datas.push(dataFormatada);
                valorEmCaixa += lancamento.valor;
                valores.push(valorEmCaixa);
            });

            const corPositiva = "#27ae60";
            const corNegativa = "#e74c3c";
            const corCurva = valorEmCaixa >= 0 ? corPositiva : corNegativa;

            this.chartInstance = new Chart(canvas, {
                type: "line",
                data: {
                    labels: datas,
                    datasets: [
                        {
                            label: "Saldo (R$)",
                            borderColor: corCurva,
                            backgroundColor: (ctx) => {
                                const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 200);
                                gradient.addColorStop(0, corCurva + "40");
                                gradient.addColorStop(1, corCurva + "05");
                                return gradient;
                            },
                            data: valores,
                            fill: true,
                            tension: 0.4,
                            pointRadius: 6,
                            pointHoverRadius: 10,
                            pointBackgroundColor: "#fff",
                            pointBorderColor: corCurva,
                            pointBorderWidth: 3,
                            borderWidth: 3
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    },
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            backgroundColor: '#fff',
                            titleColor: '#333',
                            bodyColor: '#666',
                            borderColor: '#eee',
                            borderWidth: 1,
                            padding: 12,
                            displayColors: false,
                            callbacks: {
                                label: function (context) {
                                    return 'R$ ' + context.parsed.y.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            display: true,
                            grid: {
                                display: false
                            },
                            ticks: {
                                color: '#999',
                                font: {
                                    size: 11
                                }
                            }
                        },
                        y: {
                            display: true,
                            grid: {
                                color: '#f0f0f0'
                            },
                            ticks: {
                                color: '#999',
                                font: {
                                    size: 11
                                },
                                callback: function (value) {
                                    return 'R$ ' + value.toLocaleString('pt-BR');
                                }
                            }
                        }
                    }
                }
            });
        }
    },
    watch: {
        todosLancamentos: {
            handler() {
                this.$nextTick(() => {
                    this.renderizarGrafico();
                });
            },
            deep: true
        }
    },
    mounted() {
        this.renderizarGrafico();
    }
};
</script>

<style scoped>
.grafico-container {
    margin-top: 25px;
    padding-top: 25px;
    border-top: 1px solid #eee;
}

.grafico-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.grafico-header h3 {
    margin: 0;
    font-size: 1rem;
    color: var(--cor-texto);
    font-weight: 600;
}

.grafico-info {
    font-size: 0.85rem;
    color: var(--cor-texto-secundario);
    background: #f5f5f5;
    padding: 4px 12px;
    border-radius: 20px;
}

.grafico-wrapper {
    height: 220px;
    position: relative;
}

.sem-dados {
    text-align: center;
    padding: 40px 20px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 12px;
}

.sem-dados-icon {
    font-size: 2.5rem;
    display: block;
    margin-bottom: 15px;
    opacity: 0.7;
}

.sem-dados p {
    margin: 0 0 5px 0;
    color: var(--cor-texto);
    font-weight: 500;
}

.sem-dados small {
    color: var(--cor-texto-secundario);
    font-size: 0.85rem;
}
</style>