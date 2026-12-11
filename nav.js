document.addEventListener("DOMContentLoaded", function() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    let currentPath = window.location.pathname.split('/').pop();
    if (!currentPath || currentPath === '') currentPath = 'index.html';

    const activeClass = (path) => currentPath === path ? 'class="active"' : '';

    sidebar.innerHTML = `
        <h2>Pathfinder 1e</h2>
        <nav class="side-nav">
            <a href="index.html" ${activeClass('index.html')}>Главная</a>

            <!-- СПИСОК КНИГ -->
            <details ${currentPath === 'category.html' ? 'open' : ''}>
                <summary>Список книг</summary>
                <div class="nested-links">
                    <a href="category.html?type=Pathfinder RPG">Pathfinder RPG</a>
                    <a href="category.html?type=Player Companion">Player Companion</a>
                    <a href="category.html?type=Campaign Setting">Campaign Setting</a>
                    <a href="category.html?type=Adventure Path">Adventure Path</a>
                    <a href="category.html?type=Modules">Modules</a>
                    <a href="category.html?type=Pathfinder Society">Pathfinder Society</a>
                </div>
            </details>

            <!-- СОЗДАНИЕ -->
            <details ${['races.html', 'feats.html', 'traits.html', 'spells.html'].includes(currentPath) ? 'open' : ''}>
                <summary>Создание</summary>
                <div class="nested-links">
                    <a href="races.html" ${activeClass('races.html')}>Народы</a>
                    <a href="#">Классы</a>
                    <a href="#">Архетипы</a>
                    <a href="#">Навыки</a>
                    <a href="feats.html" ${activeClass('feats.html')}>Черты</a>
                    <a href="traits.html" ${activeClass('traits.html')}>Штрихи</a>
                    <a href="spells.html" ${activeClass('spells.html')}>Заклинания</a>
                </div>
            </details>

            <!-- СНАРЯЖЕНИЕ -->
            <details>
                <summary>Снаряжение</summary>
                <div class="nested-links">
                    <a href="#">Оружие</a>
                    <a href="#">Доспехи</a>
                    <a href="#">Товары и услуги</a>
                    <details>
                        <summary>Волшебные предметы</summary>
                        <div class="nested-links">
                            <a href="#">Все предметы</a>
                            <a href="#">Зелья</a>
                            <a href="#">Кольца</a>
                            <a href="#">Свитки</a>
                            <a href="#">Посохи</a>
                            <a href="#">Артефакты</a>
                        </div>
                    </details>
                </div>
            </details>

            <!-- БЕСТИАРИЙ -->
            <details>
                <summary>Бестиарий</summary>
                <div class="nested-links">
                    <a href="#">Все существа</a>
                    <a href="#">Создание чудовища</a>
                    <a href="#">Шаблоны</a>
                    <a href="#">Фамильяры</a>
                    <a href="#">Эйдолоны</a>
                </div>
            </details>

            <!-- ПРАВИЛА -->
            <details>
                <summary>Правила</summary>
                <div class="nested-links">
                    <a href="#">Основные правила</a>
                    <a href="#">Развитие персонажа</a>
                    <a href="#">Правила боя</a>
                    <a href="#">Ведение игры</a>
                    <a href="#">Мифичность</a>
                    <a href="#">Мир (Божества, Планы)</a>
                </div>
            </details>

            <hr style="border-color: #34495e; width: 100%; margin: 10px 0;">
            <a href="license.html" ${activeClass('license.html')}>Лицензия OGL</a>
        </nav>
    `;
});
