<template>
    <div class="header">
        <div class="header-content">
            <h1>JULIUS</h1>
            <p>Colocando sua vida financeira em ordem</p>
        </div>
        <div class="header-decoration"></div>
    </div>
</template>

<script>
export default {
    name: 'AppHeader'
}
</script>

<style scoped>
.header {
    background: linear-gradient(135deg, #5333ed 0%, #7c5ce7 50%, #a29bfe 100%);
    color: white;
    padding: 40px 30px 50px 30px;
    position: relative;
    overflow: hidden;
}

.header::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -10%;
    width: 400px;
    height: 400px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
}

.header::after {
    content: '';
    position: absolute;
    bottom: -30%;
    left: 10%;
    width: 300px;
    height: 300px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 50%;
}

.header-content {
    position: relative;
    z-index: 1;
    max-width: 1400px;
    margin: 0 auto;
}

h1 {
    font-family: "padrao";
    font-size: 3rem;
    font-weight: 700;
    margin: 0 0 10px 0;
    letter-spacing: 2px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

p {
    font-family: "padrao";
    font-size: 1.2rem;
    margin: 0;
    opacity: 0.9;
    font-weight: 400;
}

.header-decoration {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 20px;
    background: var(--cor-fundo);
    border-radius: 20px 20px 0 0;
}

@media (max-width: 600px) {
    h1 {
        font-size: 2rem;
    }

    p {
        font-size: 1rem;
    }
}
</style>