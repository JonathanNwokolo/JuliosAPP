<template>
  <div>
    <Marca />
    <Header />

    <div id="container">
      <PainelLancamentos />
      <PainelResumo />

    </div>
  </div>
</template>

<script>
import PainelResumo from './components/PainelResumo.vue'
import PainelLancamentos from './components/PainelLancamentos.vue'
import Header from './components/Header.vue'
import Marca from './components/Marca.vue'

export default {
  name: 'App',
  components: {
    Marca, Header, PainelLancamentos, PainelResumo

  }
}
</script>

<style>
@font-face {
  font-family: "padrao";
  src: url(./fonts/KumbhSans-Regular.ttf);
  font-weight: 400;
}

@font-face {
  font-family: "padrao";
  src: url(./fonts/KumbhSans-Bold.ttf);
  font-weight: 700;
}

:root {
  --cor-destaque: #5333ed;
  --cor-destaque-hover: #4025c9;
  --cor-entrada: #27ae60;
  --cor-entrada-bg: rgba(39, 174, 96, 0.1);
  --cor-gasto: #e74c3c;
  --cor-gasto-bg: rgba(231, 76, 60, 0.1);
  --cor-fundo: #f0f2f5;
  --cor-card: #ffffff;
  --cor-texto: #2c3e50;
  --cor-texto-secundario: #7f8c8d;
  --sombra-card: 0 4px 15px rgba(0, 0, 0, 0.08);
  --sombra-card-hover: 0 8px 25px rgba(0, 0, 0, 0.12);
  --border-radius: 16px;
  --transition: all 0.3s ease;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background-color: var(--cor-fundo);
  font-family: "padrao", -apple-system, BlinkMacSystemFont, sans-serif;
  color: var(--cor-texto);
  line-height: 1.6;
}

#container {
  display: flex;
  padding: 30px;
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
}

@media (max-width: 900px) {
  #container {
    flex-direction: column;
    padding: 15px;
  }
}
</style>
