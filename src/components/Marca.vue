<template>
    <div class="marca-container">
        <a href="#" class="logo-link">
            <div class="logo-icon">
                <img src="../img/LogoJulius.png" alt="Julius" />
            </div>
            <span class="logo-text">JULIUS</span>
        </a>

        <div class="menu-info">
            <span class="badge">Beta</span>
            <span class="subtitle">Controle Financeiro</span>
        </div>
    </div>
</template>

<script>
export default {
    name: "MarcaHeader",
};
</script>

<style scoped>
.marca-container {
    background-color: var(--cor-card);
    font-family: "padrao";
    padding: 15px 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
    position: sticky;
    top: 0;
    z-index: 100;
}

.logo-icon {
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 12px;
}

.logo-icon img {
    width: 50px;
    height: auto;
}

.logo-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    transition: var(--transition);
}

.logo-link:hover {
    transform: translateY(-2px);
}

.logo-text {
    color: var(--cor-destaque);
    font-size: 1.4rem;
    font-weight: 700;
    letter-spacing: 1px;
}

.menu-info {
    display: flex;
    align-items: center;
    gap: 15px;
}

.badge {
    background: linear-gradient(135deg, var(--cor-destaque) 0%, #7c5ce7 100%);
    color: white;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.subtitle {
    color: var(--cor-texto-secundario);
    font-size: 0.9rem;
    font-weight: 400;
}

@media (max-width: 600px) {
    .subtitle {
        display: none;
    }
}
</style>