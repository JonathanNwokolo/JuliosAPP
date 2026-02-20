# 💰 JULIUS - Controle Financeiro Pessoal

<p align="center">
  <img src="src/img/LogoJulius.png" alt="Julius Logo" width="120">
</p>

<p align="center">
  <strong>Colocando sua vida financeira em ordem</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue.js-3.2-4FC08D?style=flat-square&logo=vue.js" alt="Vue 3">
  <img src="https://img.shields.io/badge/Vuex-4.1-4FC08D?style=flat-square&logo=vue.js" alt="Vuex 4">
  <img src="https://img.shields.io/badge/Chart.js-4.5-FF6384?style=flat-square&logo=chart.js" alt="Chart.js">
  <img src="https://img.shields.io/badge/Status-Beta-yellow?style=flat-square" alt="Beta">
</p>

---

## 📖 Sobre o Projeto

Julius é uma aplicação web de controle financeiro pessoal desenvolvida com Vue.js 3. O projeto permite gerenciar suas entradas e saídas de dinheiro de forma simples e visual, com gráficos que mostram a evolução do seu saldo ao longo do tempo.

Este projeto foi desenvolvido acompanhando o curso/tutorial do professor **Sidney Roberto**.

## ✨ Funcionalidades

- ✅ **Adicionar lançamentos** - Registre entradas e gastos com descrição e data
- ✅ **Visualizar saldo** - Acompanhe seu saldo atual em tempo real
- ✅ **Excluir lançamentos** - Remova lançamentos indesejados
- ✅ **Gráfico de evolução** - Visualize o comportamento do seu dinheiro ao longo do tempo
- ✅ **Resumo financeiro** - Veja o total de entradas e gastos separadamente
- ✅ **Interface responsiva** - Funciona em desktop e dispositivos móveis

## 🛠️ Tecnologias Utilizadas

| Tecnologia                           | Versão | Descrição                        |
| ------------------------------------ | ------ | -------------------------------- |
| [Vue.js](https://vuejs.org/)         | 3.2    | Framework JavaScript progressivo |
| [Vuex](https://vuex.vuejs.org/)      | 4.1    | Gerenciamento de estado          |
| [Chart.js](https://www.chartjs.org/) | 4.5    | Biblioteca de gráficos           |
| [Vue CLI](https://cli.vuejs.org/)    | 5.0    | Ferramenta de desenvolvimento    |

## 📦 Estrutura do Projeto

```
julios-appvue/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── blocoLancamento.vue    # Card de cada lançamento
│   │   ├── GraficoComportamento.vue # Gráfico de linha
│   │   ├── Header.vue             # Cabeçalho com título
│   │   ├── Marca.vue              # Navbar com logo
│   │   ├── PainelLancamentos.vue  # Formulário e lista
│   │   └── PainelResumo.vue       # Resumo e gráfico
│   ├── fonts/
│   ├── img/
│   ├── store/
│   │   └── index.js               # Vuex store
│   ├── App.vue
│   └── main.js
├── package.json
└── README.md
```

## 🚀 Como Executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (v14 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### Instalação

1. Clone o repositório ou baixe os arquivos:

```bash
git clone <url-do-repositorio>
cd julios-appvue
```

2. Instale as dependências:

```bash
npm install
```

3. Execute o servidor de desenvolvimento:

```bash
npm run serve
```

4. Acesse no navegador:

```
http://localhost:8080
```

### Outros Comandos

```bash
# Compilar para produção
npm run build

# Executar lint
npm run lint
```



### Tela Principal

A interface apresenta dois painéis principais:

- **Painel de Lançamentos** (esquerda): Formulário para adicionar novos lançamentos e lista dos lançamentos cadastrados
- **Painel de Resumo** (direita): Saldo atual, totais de entradas/gastos e gráfico de evolução

## 🎨 Design

O projeto utiliza:

- **Paleta de cores**: Roxo (#5333ed) como cor principal, verde (#27ae60) para entradas e vermelho (#e74c3c) para gastos
- **Tipografia**: KumbhSans (Regular e Bold)
- **Efeitos**: Gradientes, sombras suaves, animações de transição
- **Layout**: Flexbox responsivo


## 📄 Licença

Este projeto foi desenvolvido para fins educacionais.

---

<p align="center">
  Feito com  acompanhando Sidney Roberto
</p>


![alt text](image.png)

https://julios-app.vercel.app/
