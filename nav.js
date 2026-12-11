// Этот скрипт автоматически вставляет меню в блок с id="sidebar"
document.addEventListener("DOMContentLoaded", function() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    let currentPath = window.location.pathname.split('/').pop();
    if (!currentPath || currentPath === '') currentPath = 'index.html';

    // Вспомогательная функция для подсветки активной ссылки
    const activeClass = (path) => currentPath === path ? 'class="active"' : '';

    sidebar.innerHTML = `
        <h2>Pathfinder 1e</h2>
        <nav class="side-nav">
            <a href="index.html" ${activeClass('index.html')}>Главная</a>

            <!-- ИНФО -->
            <details>
                <summary>Инфо</summary>
                <a href="#">Список книг</a>
                <a href="#">Контакты</a>
                <a href="#">Благодарности</a>
                <details>
                    <summary>Полезное</summary>
                    <a href="#">Лист персонажа</a>
                    <a href="#">Ссылки</a>
                    <a href="#">Генераторы</a>
                    <a href="#">Броски кубиков</a>
                </details>
            </details>

            <!-- СОЗДАНИЕ -->
            <details ${['feats.html', 'traits.html', 'spells.html'].includes(currentPath) ? 'open' : ''}>
                <summary>Создание</summary>
                <a href="#">Народы</a>
                <a href="#">Классы</a>
                <a href="#">Архетипы</a>
                <a href="#">Персонажи ведущего</a>
                <a href="#">Навыки</a>
                <a href="feats.html" ${activeClass('feats.html')}>Черты</a>
                <a href="traits.html" ${activeClass('traits.html')}>Штрихи</a>
                <a href="spells.html" ${activeClass('spells.html')}>Заклинания</a>
            </details>

            <!-- СНАРЯЖЕНИЕ -->
            <details>
                <summary>Снаряжение</summary>
                <a href="#">Богатство и деньги</a>
                <a href="#">Оружие</a>
                <a href="#">Доспехи</a>
                <a href="#">Особые материалы</a>
                <a href="#">Товары и услуги</a>
                <details>
                    <summary>Волшебные предметы</summary>
                    <a href="#">Все предметы</a>
                    <a href="#">Броня</a>
                    <a href="#">Оружие</a>
                    <a href="#">Зелья</a>
                    <a href="#">Кольца</a>
                    <a href="#">Свитки</a>
                    <a href="#">Посохи</a>
                    <a href="#">Жезлы</a>
                    <a href="#">Волшебные вещицы</a>
                    <a href="#">Артефакты</a>
                </details>
            </details>

            <!-- БЕСТИАРИЙ -->
            <details>
                <summary>Бестиарий</summary>
                <a href="#">Общее описание</a>
                <a href="#">Все существа</a>
                <details>
                    <summary>Приложения</summary>
                    <a href="#">Создание чудовища</a>
                    <a href="#">Усиление чудовищ</a>
                    <a href="#">Шаблоны</a>
                    <a href="#">Типы существ</a>
                </details>
                <details>
                    <summary>Верные звери</summary>
                    <a href="#">Все звери</a>
                    <a href="#">Фамильяры</a>
                    <a href="#">Эйдолоны</a>
                </details>
            </details>

            <!-- ПРАВИЛА -->
            <details>
                <summary>Правила</summary>
                <a href="#">Что такое Pathfinder</a>
                <a href="#">Основные правила</a>
                <a href="#">Развитие персонажа</a>
                <a href="#">Описание навыков</a>
                <a href="#">Описание черт</a>
                <a href="#">Описание штрихов</a>
                <details>
                    <summary>Описание заклинаний</summary>
                    <a href="#">Школы заклинаний</a>
                    <a href="#">Мистические заклинания</a>
                    <a href="#">Сакральные заклинания</a>
                </details>
                <details>
                    <summary>Снаряжение</summary>
                    <a href="#">Правила покупки</a>
                    <a href="#">Ношение предметов</a>
                    <a href="#">Создание предметов</a>
                </details>
                <details>
                    <summary>Правила боя</summary>
                    <a href="#">Действия в бою</a>
                    <a href="#">Ранения и смерть</a>
                    <a href="#">Особые атаки</a>
                    <a href="#">Варианты правил</a>
                </details>
                <a href="#">Ведение игры</a>
                <a href="#">Мифичность</a>
                <details>
                    <summary>Мир</summary>
                    <a href="#">Божества</a>
                    <a href="#">Подземелья</a>
                    <a href="#">Города</a>
                    <a href="#">Планы</a>
                    <a href="#">Опасная среда</a>
                </details>
            </details>

            <!-- ПЕРЕВОДЫ -->
            <details>
                <summary>Переводы</summary>
                <a href="#">Pathfinder Society</a>
                <a href="#">Adventure Path</a>
                <a href="#">Modules</a>
                <a href="#">Player Companion</a>
                <a href="#">Campaign Setting</a>
            </details>

            <hr style="border-color: #34495e; width: 100%; margin: 10px 0;">
            <a href="license.html" ${activeClass('license.html')}>Лицензия OGL</a>
        </nav>
    `;
});
