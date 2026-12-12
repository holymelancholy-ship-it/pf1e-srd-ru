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
    "Дварф": "dwarf", "Эльф": "elf", "Гном": "gnome", "Полурослик": "halfling", 
    "Полуэльф": "halfElf", "Полуорк": "halfOrc", "Человек": "human",
    "Дампир": "dhampir", "Подменыш": "changeling", "Ваянг": "wayang", 
    "Кобольд": "kobold", "Глубинный гибрид": "deepOneHybrid", "Самсаран": "samsaran",
    "Аасимар": "aasimar", "Андроид": "android", "Астомой": "astomoi", 
    "Афорит": "aphorite", "Африт": "ifrit", "Ванара": "vanara", 
    "Виваран": "wyvaran", "Вирвуд": "wyrwood", "Вишканья": "vishkanya", 
    "Высокорожденный дроу": "drowNoble", "Ганзи": "ganzi", "Гатлейн": "gathlain", 
    "Гоблин": "goblin", "Горан": "ghoran", "Гриппли": "grippli", 
    "Двергар": "duergar", "Дроу": "drow", "Калиньи": "caligni", 
    "Касатха": "kasatha", "Кицунэ": "kitsune", "Кошколюд": "catfolk", 
    "Крысолюд": "ratfolk", "Лиановый леший": "vineLeshy", "Мерфолк": "merfolk", 
    "Мунаври": "munavri", "Нагаджи": "nagaji", "Обезьяна-гоблин": "monkeyGoblin", 
    "Ореад": "oread", "Орк": "orc", "Рыболюд": "gillman", 
    "Свирфнеблин": "svirfneblin", "Сильф": "sylph", "Стрикс": "strix", 
    "Сули": "suli", "Сумеречный странник": "duskwalker", "Тифлинг": "tiefling", 
    "Трокс": "trox", "Тэнгу": "tengu", "Ундина": "undine", 
    "Фетчлинг": "fetchling", "Хобгоблин": "hobgoblin", "Шабти": "shabti", 
    "Шкурокожий": "skinwalker"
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
    
    if (availableRaces[title]) {
        return `<a href="race.html?race=${availableRaces[title]}" class="race-item" style="text-decoration:none;">${innerHtml}</a>`;
    }
    return `<div class="race-item">${innerHtml}</div>`;
}

function formatTranslator(t) {
    if (!t) return 'Не установлен';
    if (Array.isArray(t) && t.length > 0) return t.join(', ');
    if (typeof t === 'string' && t.trim() !== '') return t;
    return 'Не установлен';
}
