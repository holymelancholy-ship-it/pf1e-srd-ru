// Этот скрипт автоматически вставляет меню в блок с id="sidebar"
document.addEventListener("DOMContentLoaded", function() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.innerHTML = `
            <h2>Pathfinder 1e</h2>
            <a href="index.html">Главная</a>
            <a href="feats.html">Черты</a>
            <a href="traits.html">Штрихи</a>
            <a href="spells.html">Заклинания</a>
            <a href="license.html">Лицензия OGL</a>
        `;
    }
});
