// --- ОБЩИЕ ХЕЛПЕРЫ ---
function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

function formatDescription(text) {
    if (!text) return '';
    let html = escapeHtml(text);
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    return html;
}

// --- СЛОВАРЬ ДОСТУПНЫХ РАС (для ссылок) ---
const availableRaces = {
   // Core Rulebook (CR)
"Гном": "gnome",
"Дварф": "dwarf",
"Полуорк": "half-orc",
"Полурослик": "halfling",
"Полуэльф": "half-elf",
"Человек": "human",
"Эльф": "elf",

// Advanced Race Guide (ARG)
"Аасимар": "aasimar",
"Африт": "ifrit",
"Вишканья": "vishkanya",
"Дампир": "dhampir",
"Кицунэ": "kitsune",
"Кошколюд": "catfolk",
"Крысолюд": "ratfolk",
"Ореад": "oread",
"Сильф": "sylph",
"Сули": "suli",
"Ундина": "undine",
"Фетчлинг": "fetchling",

// Bestiary 1 (B1)
"Высокорожденный дроу": "drow-noble",
"Гоблин": "goblin",
"Двергар": "duergar",
"Дроу": "drow",
"Кобольд": "kobold",
"Мерфолк": "merfolk",
"Орк": "orc",
"Свирфнеблин": "svirfneblin",
"Тифлинг": "tiefling",
"Тэнгу": "tengu",
"Хобгоблин": "hobgoblin",

// Bestiary 2 (B2)
"Гриппли": "grippli",

// Bestiary 3 (B3)
"Ванара": "vanara",

// Bestiary 4 (B4)
"Ваянг": "wayang",
"Виваран": "wyvaran",
"Вирвуд": "wyrwood",
"Касатха": "kasatha",
"Нагаджи": "nagaji",
"Подменыш": "changeling",
"Самсаран": "samsaran",
"Трокс": "trox",

// Bestiary 5 (B5)
"Андройд": "android",
"Астомой": "astomoi",
"Глубинный гибрид": "deep-one-hybrid",
"Калиньи": "caligni",
"Шабти": "shabti",
"Шкурокожий": "skinwalker",

// Bestiary 6 (B6)
"Мунаври": "munavri",
"Обезьяна-гоблин": "monkey-goblin",

// Inner Sea World Guide (ISWG)
"Рыболюд": "gillman",
"Стрикс": "strix",

// Planar Adventures (PA)
"Афорит": "aphorite",
"Ганзи": "ganzi",
"Сумеречный странник": "duskwalker",

// Ultimate Wilderness (UW)
"Гатлейн": "gathlain",
"Горан": "ghoran",
"Лиановый леший": "vine-leshy"

};

// --- ГЕНЕРАТОРЫ КАРТОЧЕК ---

function createFeatCard(f) {
    const title = f.name_ru || f.name_en || 'Без названия';
    const nameEn = f.name_ru && f.name_en ? `<div class="name-en">${escapeHtml(f.name_en)}</div>` : '';
    const metaParts = [];
    if (f.type) metaParts.push(`<span><b>Тип:</b> ${escapeHtml(f.type)}</span>`);
    if (f.source) metaParts.push(`<span><b>Источник:</b> ${escapeHtml(f.source)}</span>`);
    const meta = metaParts.length ? `<div class="meta">${metaParts.join('')}</div>` : '';
    const prereq = f.prerequisites ? `<p><span class="label">Предпосылки:</span> ${escapeHtml(f.prerequisites)}</p>` : '';
    const desc = f.description ? `<p>${escapeHtml(f.description)}</p>` : '';
    const benefit = f.benefit ? `<p><span class="label">Преимущество:</span> ${escapeHtml(f.benefit)}</p>` : '';
    const normal = f.normal ? `<p><span class="label">Обычно:</span> ${escapeHtml(f.normal)}</p>` : '';
    const special = f.special ? `<p><span class="label">Особое:</span> ${escapeHtml(f.special)}</p>` : '';

    return `<div class="feat">
        <h2>${escapeHtml(title)}</h2>${nameEn}${meta}${prereq}${desc}${benefit}${normal}${special}
        <div class="translator-line">Перевод: ${escapeHtml(formatTranslator(f.translator))}</div>
    </div>`;
}

function createTraitCard(f) {
    const title = f.name_ru || f.name_en || 'Без названия';
    const nameEn = f.name_ru && f.name_en ? `<div class="name-en">${escapeHtml(f.name_en)}</div>` : '';
    const metaParts = [];
    if (f.type) metaParts.push(`<span><b>Тип:</b> ${escapeHtml(f.type)}</span>`);
    if (f.source) metaParts.push(`<span><b>Источник:</b> ${escapeHtml(f.source)}</span>`);
    const meta = metaParts.length ? `<div class="meta">${metaParts.join('')}</div>` : '';
    const prereq = f.prerequisites ? `<p><span class="label">Предпосылки:</span> ${escapeHtml(f.prerequisites)}</p>` : '';
    const desc = f.description ? `<p>${escapeHtml(f.description)}</p>` : '';
    const benefit = f.benefit ? `<p><span class="label">Преимущество:</span> ${escapeHtml(f.benefit)}</p>` : '';

    return `<div class="trait">
        <h2>${escapeHtml(title)}</h2>${nameEn}${meta}${prereq}${desc}${benefit}
        <div class="translator-line">Перевод: ${escapeHtml(formatTranslator(f.translator))}</div>
    </div>`;
}

function createSpellCard(f) {
    const title = f.name_ru || f.name_en || 'Без названия';
    const nameEn = f.name_ru && f.name_en ? ` <span class="name-en">(${escapeHtml(f.name_en)})</span>` : '';
    const levelText = f.level ? ` <span class="spell-level">[Уровень ${escapeHtml(f.level)}]</span>` : '';
    let statsHtml = '';
    if (f.casting_time || f.components || f.range || f.target || f.duration || f.saving_throw || f.spell_resistance) {
        statsHtml = `
        <div class="spell-stats">
            ${f.casting_time ? `<div><b>Время:</b> ${escapeHtml(f.casting_time)}</div>` : ''}
            ${f.components ? `<div><b>Компоненты:</b> ${escapeHtml(f.components)}</div>` : ''}
            ${f.range ? `<div><b>Дистанция:</b> ${escapeHtml(f.range)}</div>` : ''}
            ${f.target ? `<div><b>Цель:</b> ${escapeHtml(f.target)}</div>` : ''}
            ${f.duration ? `<div><b>Длительность:</b> ${escapeHtml(f.duration)}</div>` : ''}
            ${f.saving_throw ? `<div><b>Испытание:</b> ${escapeHtml(f.saving_throw)}</div>` : ''}
            ${f.spell_resistance ? `<div><b>Устойчивость к магии:</b> ${escapeHtml(f.spell_resistance)}</div>` : ''}
        </div>`;
    }
    return `<div class="spell-card">
        <h2>${escapeHtml(title)}${nameEn}${levelText}</h2>
        ${f.school ? `<div class="spell-school"><b>Школа:</b> ${escapeHtml(f.school)}</div>` : ''}
        ${f.circle ? `<div class="spell-circle"><b>Круг:</b> ${escapeHtml(f.circle)}</div>` : ''}
        ${statsHtml}
        <div class="spell-desc">${formatDescription(f.description)}</div>
        ${f.source ? `<div class="source-line"><b>Источник:</b> ${escapeHtml(f.source)}</div>` : ''}
        <div class="translator-line">Перевод: ${escapeHtml(formatTranslator(f.translator))}</div>
    </div>`;
}

function createRaceCard(r) {
    const title = r.name_ru || r.name_en || 'Без названия';
    const sourceBadge = r.source ? `<span class="race-abbr">${r.source}</span>` : '';
    let innerHtml = `<span class="race-name" title="${title}">${title}</span>${sourceBadge}`;
    
    // Если раса есть в словаре доступных, делаем её синей и кликабельной
    if (availableRaces[title]) {
        return `<a href="race.html?race=${availableRaces[title]}" class="race-item available">${innerHtml}</a>`;
    }
    
    // Если нет — делаем серой и некликабельной
    return `<div class="race-item unavailable">${innerHtml}</div>`;
}

function formatTranslator(t) {
    if (!t) return 'Не установлен';
    if (Array.isArray(t) && t.length > 0) return t.join(', ');
    if (typeof t === 'string' && t.trim() !== '') return t;
    return 'Не установлен';
}
