const pptxgen = require("pptxgenjs");
const fs = require("fs");
const { applyTheme } = require("/root/.claude/skills/synced/4c7e8bd5-0f58-4c3a-930a-33c07e48cede_048354bd-03e6-4a78-82cf-52fea46d065f/pptx/scripts/apply_theme.js");

const OUT = process.argv[2] || "deck.pptx";
const THEME = {
  name: "MTR Strategy",
  headFontFace: "Arial",
  bodyFontFace: "Arial",
  colors: {
    dk1: "1B2430", lt1: "FFFFFF", dk2: "0B2A4A", lt2: "EEF3F8",
    accent1: "0078C8", accent2: "00A3AD", accent3: "F39200",
    accent4: "6B7A8F", accent5: "2E9E5B", accent6: "D64545",
    hlink: "0078C8", folHlink: "6B7A8F",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Управление запасами МТР: стратегия развития 2027–2030";
pres.subject = "Материалы к заседанию Правления";
const C = pres.SchemeColor;
const S = pres.ShapeType;
const W = 13.333;

// ---------- layouts ----------
pres.defineSlideMaster({
  title: "TITLE",
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.9, w: 6.6, h: 2.0, fontSize: 36, bold: true, color: C.background1, valign: "bottom", align: "left", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 4.1, w: 6.6, h: 1.4, fontSize: 18, color: C.background1, valign: "top", margin: 0 }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: C.background1 },
  margin: [0.5, 0.5, 0.6, 0.5],
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.5, y: 0.3, w: 9, h: 0.3, fontSize: 12, bold: true, color: C.accent2, margin: 0, valign: "middle" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.62, w: 12.3, h: 0.85, fontSize: 28, bold: true, color: C.text2, margin: 0, valign: "top", align: "left" }, text: "" } },
    { text: { text: "Управление МТО ДзиКС · Стратегия управления запасами МТР 2027–2030", options: { x: 0.5, y: 7.05, w: 9, h: 0.3, fontSize: 10, color: C.accent4, margin: 0 } } },
  ],
  slideNumber: { x: 12.33, y: 7.05, w: 0.5, h: 0.3, fontSize: 10, color: C.accent4, align: "right" },
});
pres.defineSlideMaster({
  title: "DARK",
  background: { color: C.text2 },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: 0.5, y: 0.3, w: 9, h: 0.3, fontSize: 12, bold: true, color: C.accent2, margin: 0, valign: "middle" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.62, w: 12.3, h: 0.85, fontSize: 28, bold: true, color: C.background1, margin: 0, valign: "top", align: "left" }, text: "" } },
  ],
  slideNumber: { x: 12.33, y: 7.05, w: 0.5, h: 0.3, fontSize: 10, color: C.background2, align: "right" },
});

// ---------- helpers ----------
let n = 0;
const nm = (p) => `${p}-${++n}`;
function icon(slide, x, y, d, shape, fill, opts = {}) {
  slide.addShape(S.ellipse, { x, y, w: d, h: d, fill: { color: fill }, line: { type: "none" }, objectName: nm("icon-bg") });
  const k = opts.k || 0.52;
  const s = d * k;
  slide.addShape(shape, { x: x + (d - s) / 2, y: y + (d - s) / 2, w: s, h: s, fill: { color: opts.glyph || C.background1 }, line: { type: "none" }, objectName: nm("icon") });
}
function numBadge(slide, x, y, d, num, fill) {
  slide.addText(String(num), { shape: S.ellipse, x, y, w: d, h: d, fill: { color: fill }, color: C.background1, bold: true, fontSize: 14, align: "center", valign: "middle", margin: 0, objectName: nm("badge") });
}
function card(slide, x, y, w, h, fill) {
  slide.addShape(S.roundRect, { x, y, w, h, rectRadius: 0.08, fill: { color: fill || C.background2 }, line: { type: "none" }, objectName: nm("card") });
}
function content(section, kicker, title) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addText(kicker, { placeholder: "kicker" });
  s.addText(title, { placeholder: "title" });
  return s;
}

// ===== 1. Title =====
pres.addSection({ title: "Введение" });
{
  const s = pres.addSlide({ masterName: "TITLE", sectionTitle: "Введение" });
  s.addImage({ path: "ppt/media/image1.jpeg", x: 0, y: 0, w: W, h: 7.5, objectName: "cover-photo" });
  s.addShape(S.rect, { x: 0, y: 0, w: 7.8, h: 7.5, fill: { color: C.text2, transparency: 12 }, line: { type: "none" }, objectName: "cover-panel" });
  s.addText("Материалы к заседанию Правления", { x: 0.6, y: 1.2, w: 6.6, h: 0.4, fontSize: 14, bold: true, color: C.accent2, margin: 0, isTextBox: true, objectName: "cover-kicker" });
  s.addText("Управление запасами МТР в ГК ПАО «Газпром нефть»", { placeholder: "title" });
  s.addText("Стратегия развития процесса на 2027–2030 гг.", { placeholder: "body" });
  s.addText("Управление МТО ДзиКС ПАО «Газпром нефть» · 2026", { x: 0.6, y: 6.5, w: 6.6, h: 0.4, fontSize: 14, color: C.background2, margin: 0, isTextBox: true, objectName: "cover-owner" });
  s.addNotes("Цель выступления — получить решение Правления по стратегии развития процесса управления запасами МТР на 2027–2030 гг. Регламент: 10 слайдов, около 15 минут и вопросы.");
}

// ===== 2. Executive summary =====
pres.addSection({ title: "Стратегия" });
{
  const s = content("Стратегия", "РЕЗЮМЕ", "Запасы МТР становятся управляемым процессом с измеримым эффектом к 2030 году");
  // key message panel
  s.addShape(S.roundRect, { x: 0.5, y: 1.75, w: 4.6, h: 4.95, rectRadius: 0.1, fill: { color: C.text2 }, line: { type: "none" }, objectName: "key-panel" });
  s.addText("Ключевая идея", { x: 0.85, y: 2.05, w: 3.9, h: 0.4, fontSize: 14, bold: true, color: C.accent2, margin: 0, isTextBox: true, objectName: "key-label" });
  s.addText("Переходим от учёта запасов к управлению ими на данных: потребность, запас Группы и закупка синхронизированы, а каждое решение подтверждается эффектом", { x: 0.85, y: 2.55, w: 3.9, h: 3.0, fontSize: 20, bold: true, color: C.background1, margin: 0, valign: "top", isTextBox: true, objectName: "key-text" });
  s.addText("Горизонт: 2027–2030 гг. · периметр: все Общества ГК", { x: 0.85, y: 5.85, w: 3.9, h: 0.55, fontSize: 12, color: C.background2, margin: 0, isTextBox: true, objectName: "key-scope" });

  const rows = [
    { t: "Что получаем", d: "Оборачиваемость 90 дней, уровень НЭЗ −30 %, перераспределение 6–8 млрд руб. в год внутри Группы", sh: S.upArrow, c: C.accent5 },
    { t: "Как достигаем", d: "10 направлений развития, модель работы КЦ «сигнал → эффект», цифровой контур 1С Шерпа + Дашборд + ИИ-агенты", sh: S.gear6, c: C.accent1 },
    { t: "Что просим у Правления", d: "Утвердить стратегию и целевые ориентиры, закрепить КПЭ Обществ, владельца процесса и приоритет ИТ-доработок", sh: S.flowChartDocument, c: C.accent3 },
  ];
  rows.forEach((r, i) => {
    const y = 1.75 + i * 1.7;
    card(s, 5.4, y, 7.43, 1.45);
    icon(s, 5.65, y + 0.3, 0.85, r.sh, r.c);
    s.addText(r.t, { x: 6.75, y: y + 0.18, w: 5.85, h: 0.4, fontSize: 16, bold: true, color: C.text2, margin: 0, isTextBox: true, objectName: nm("sum-h") });
    s.addText(r.d, { x: 6.75, y: y + 0.58, w: 5.85, h: 0.75, fontSize: 14, color: C.text1, margin: 0, valign: "top", isTextBox: true, objectName: nm("sum-d") });
  });
  s.addNotes("Главное сообщение: запасы МТР — не учётная, а управленческая задача. Цели количественные, направления закрывают весь жизненный цикл запаса, от проектирования до реализации НВИ. В конце — четыре решения, которые просим принять.");
}

// ===== 3. Methodological basis =====
{
  const s = content("Стратегия", "МЕТОДОЛОГИЧЕСКАЯ ОСНОВА", "Стратегия опирается на признанные модели управления процессами");
  const src = [
    { t: "Шесть элементов BPM", d: "Rosemann, vom Brocke. Handbook on BPM, Springer, 2015", sh: S.cube, c: C.accent1 },
    { t: "Модель зрелости PEMM", d: "Hammer M. The Process Audit. HBR, 2007", sh: S.star5, c: C.accent2 },
    { t: "Процессный подход", d: "ГОСТ Р ИСО 9001-2015, п. 4.4; цикл PDCA", sh: S.circularArrow, c: C.accent3 },
  ];
  src.forEach((r, i) => {
    const x = 0.5 + i * 4.18;
    card(s, x, 1.7, 3.93, 1.15);
    icon(s, x + 0.2, 1.88, 0.8, r.sh, r.c);
    s.addText(r.t, { x: x + 1.15, y: 1.83, w: 2.65, h: 0.4, fontSize: 15, bold: true, color: C.text2, margin: 0, isTextBox: true, objectName: nm("src-h") });
    s.addText(r.d, { x: x + 1.15, y: 2.23, w: 2.65, h: 0.55, fontSize: 12, color: C.accent4, margin: 0, valign: "top", isTextBox: true, objectName: nm("src-d") });
  });
  s.addText("Как элементы модели воплощены в стратегии управления запасами МТР", { x: 0.5, y: 3.15, w: 12.3, h: 0.4, fontSize: 16, bold: true, color: C.text2, margin: 0, isTextBox: true, objectName: "map-h" });
  const el = [
    ["Стратегическая увязка", "Целевые ориентиры 2030, КПЭ Обществ"],
    ["Управление процессом", "Владелец процесса, НМД, полномочия, контроль исполнения"],
    ["Методы", "Сценарное планирование, гибкие модели, ЕТП и типизация"],
    ["ИТ и данные", "1С Шерпа, Дашборд ДзиКС, Промайн, ИИ-агенты"],
    ["Люди", "Обучение, роль эксперта по подпроцессу"],
    ["Культура", "Результат — подтверждённый эффект, а не письмо"],
  ];
  const cw = 1.95, gap = 0.12;
  el.forEach((e, i) => {
    const x = 0.5 + i * (cw + gap);
    s.addText(e[0], { shape: S.homePlate, x, y: 3.7, w: cw + 0.1, h: 0.85, fill: { color: i % 2 ? C.accent1 : C.text2 }, color: C.background1, fontSize: 13, bold: true, align: "center", valign: "middle", margin: [0, 0.18, 0, 0.08], objectName: nm("el") });
    card(s, x, 4.7, cw, 2.0);
    s.addText(e[1], { x: x + 0.15, y: 4.85, w: cw - 0.3, h: 1.7, fontSize: 14, color: C.text1, margin: 0, valign: "top", isTextBox: true, objectName: nm("el-d") });
  });
  s.addNotes("Стратегия построена не «с нуля», а по каркасу шести элементов BPM (Rosemann и vom Brocke). Зрелость процесса предлагается оценивать по модели PEMM Хаммера в начале и в конце горизонта. Требования ГОСТ Р ИСО 9001-2015 (п. 4.4) дают цикл PDCA для ежегодного пересмотра. Выходные данные источников проверить перед рассылкой.");
}

// ===== 4. Targets =====
pres.addSection({ title: "Цели и направления" });
{
  const s = content("Цели и направления", "ЦЕЛЕВЫЕ ОРИЕНТИРЫ 2030", "Семь измеримых результатов к 2030 году");
  const k = [
    ["90 дней", "оборачиваемость запасов МТР", C.accent1],
    ["−30 %", "снижение уровня НЭЗ", C.accent5],
    ["6–8\u00A0млрд\u00A0₽", "объём перераспределения запасов внутри Группы в год", C.accent2],
    ["> 70 %", "необходимых доработок ИТ-инструментов реализовано", C.accent1],
    ["−10\u00A0/\u00A0+10\u00A0%", "средняя уценка НВИ / объём реализованного НВИ от переданного", C.accent3],
    ["−20 %", "трудозатраты на ручные операции", C.accent5],
    ["Эксперт", "новая роль сотрудников Обществ: от оформления операций к экспертизе подпроцесса", C.accent2],
  ];
  const cw = 2.92, ch = 2.4, g = 0.2;
  k.forEach((r, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 0.5 + col * (cw + g), y = 1.7 + row * (ch + g);
    card(s, x, y, cw, ch);
    s.addText(r[0], { x: x + 0.25, y: y + 0.25, w: cw - 0.5, h: 0.8, fontSize: 28, bold: true, color: r[2], margin: 0, valign: "middle", isTextBox: true, objectName: nm("kpi-v") });
    s.addText(r[1], { x: x + 0.25, y: y + 1.1, w: cw - 0.5, h: 1.15, fontSize: 14, color: C.text1, margin: 0, valign: "top", isTextBox: true, objectName: nm("kpi-l") });
  });
  // native chart in the 8th cell
  const x = 0.5 + 3 * (cw + g), y = 1.7 + (ch + g);
  card(s, x, y, cw, ch, C.background1);
  s.addShape(S.roundRect, { x, y, w: cw, h: ch, rectRadius: 0.08, fill: { type: "none" }, line: { color: C.background2, width: 1.5 }, objectName: "chart-frame" });
  s.addChart(pres.ChartType.line, [{ name: "Индекс НЭЗ", labels: ["2026", "2027", "2028", "2029", "2030"], values: [100, 92, 85, 77, 70] }], {
    x: x + 0.1, y: y + 0.08, w: cw - 0.2, h: ch - 0.16,
    showTitle: true, title: "Индекс уровня НЭЗ (2026 = 100)", titleFontSize: 11, titleColor: THEME.colors.dk2, titleFontFace: "+mn-lt",
    chartColors: [THEME.colors.accent5], lineSize: 2.5, lineDataSymbol: "circle", lineDataSymbolSize: 6,
    showValue: true, dataLabelPosition: "t", dataLabelFontSize: 10, dataLabelColor: THEME.colors.dk1, dataLabelFontFace: "+mn-lt",
    catAxisLabelColor: THEME.colors.accent4, catAxisLabelFontSize: 10, catAxisLabelFontFace: "+mn-lt",
    valAxisHidden: true, valAxisMinVal: 50, valAxisMaxVal: 110,
    valGridLine: { style: "none" }, catGridLine: { style: "none" }, showLegend: false,
    objectName: "chart-nez",
  });
  s.addNotes("Целевые ориентиры взяты из проекта стратегии Управления МТО. Траектория индекса НЭЗ на графике индикативная: равномерное снижение до −30 % к 2030 г.; годовые значения уточняются при утверждении КПЭ. Базовые значения 2026 г. по оборачиваемости и НЭЗ нужно добавить перед заседанием.");
}

// ===== 5. Ten directions =====
{
  const s = content("Цели и направления", "НАПРАВЛЕНИЯ РАЗВИТИЯ", "Десять направлений охватывают весь жизненный цикл запаса");
  const d = [
    ["Методология и управление", "Полный охват процесса НМД; ИИ-чат-бот по методологии", S.flowChartDocument, C.text2],
    ["Анализ Обществ", "Факторный анализ отклонений; рейтингование", S.pie, C.text2],
    ["Проектирование", "МТР из запасов в проекте; типовые решения", S.cube, C.accent1],
    ["Планирование потребности", "Сценарии «гарант / не гарант»; заявка к авг.–сент.", S.flowChartMultidocument, C.accent1],
    ["Гибкие модели обеспечения", "Правила выбора модели; синхронизация дат", S.circularArrow, C.accent1],
    ["ЕТП", "Унификация и типизация МТР; меньше ассортимент", S.frame, C.accent2],
    ["ИТ, данные, ИИ-агенты", "1С Шерпа, Дашборд, Промайн; ИИ-агенты в MRP", S.gear6, C.accent2],
    ["Логистика", "Дешевле цепочки перераспределения запасов", S.rightArrow, C.accent2],
    ["Компетенции", "Регулярное обучение; роль эксперта", S.star5, C.accent3],
    ["Стратпроект УЗиЗ", "Реализация БИ; системность результатов", S.lightningBolt, C.accent3],
  ];
  const cw = 2.3, ch = 2.45, gx = 0.2, gy = 0.2;
  d.forEach((r, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const x = 0.5 + col * (cw + gx), y = 1.7 + row * (ch + gy);
    card(s, x, y, cw, ch);
    icon(s, x + 0.2, y + 0.2, 0.7, r[2], r[3]);
    s.addText(String(i + 1).padStart(2, "0"), { x: x + cw - 0.85, y: y + 0.25, w: 0.65, h: 0.5, fontSize: 20, bold: true, color: C.accent4, align: "right", margin: 0, isTextBox: true, objectName: nm("dir-n") });
    s.addText(r[0], { x: x + 0.2, y: y + 1.0, w: cw - 0.4, h: 0.6, fontSize: 14, bold: true, color: C.text2, margin: 0, valign: "top", isTextBox: true, objectName: nm("dir-h") });
    s.addText(r[1], { x: x + 0.2, y: y + 1.6, w: cw - 0.4, h: 0.75, fontSize: 12, color: C.text1, margin: 0, valign: "top", isTextBox: true, objectName: nm("dir-d") });
  });
  s.addNotes("Цвета групп: тёмно-синий — управление и анализ; синий — формирование потребности и обеспечение; бирюзовый — стандартизация, ИТ и логистика; оранжевый — люди и стратегический проект. По каждому направлению определены ЕОЛ, мероприятия и ожидаемый результат (детализация — в приложении к стратегии). В исходной версии нумерация направлений содержала два пункта 4; здесь направления пронумерованы последовательно 1–10.");
}

// ===== 6. Flexible models =====
pres.addSection({ title: "Модель процесса" });
{
  const s = content("Модель процесса", "ГИБКИЕ МОДЕЛИ ОБЕСПЕЧЕНИЯ", "Модель обеспечения выбирается по профилю потребности, а не по привычке");
  const hdr = (t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.text2 }, fontSize: 13 } });
  const rows = [
    [hdr("Модель"), hdr("Когда применять"), hdr("Эффект на запас")],
    ["Спот-закупка", "Разовая, непрогнозируемая потребность, уникальные МТР (класс Z)", "Запас не формируется"],
    ["Прейскурант / рамочный договор", "Регулярная потребность в типовых МТР (классы X–Y)", "Поставка под потребность, короткий срок"],
    ["Консолидированный запас РЦ", "Общая номенклатура Обществ, критичные МТР (VED: V)", "Один страховой запас на Группу"],
    ["VMI / консигнация", "Высокооборачиваемые позиции, надёжный поставщик", "Запас на балансе поставщика до выборки"],
    ["Салон-магазин", "Мелкие частые позиции (класс C)", "Выдача по факту, без складирования"],
  ].map((r, i) => i === 0 ? r : r.map((c, j) => ({ text: c, options: { bold: j === 0, color: j === 0 ? C.text2 : C.text1, fill: { color: i % 2 ? C.background1 : C.background2 }, fontSize: 13 } })));
  s.addTable(rows, { x: 0.5, y: 1.7, w: 8.2, colW: [2.3, 3.6, 2.3], rowH: 0.62, valign: "middle", margin: [0.06, 0.1, 0.06, 0.1], border: { type: "solid", pt: 0.75, color: "D5DEE8" }, objectName: "models-table" });

  // date sync
  card(s, 9.0, 1.7, 3.83, 5.0);
  s.addText("Синхронизация дат", { x: 9.25, y: 1.9, w: 3.4, h: 0.4, fontSize: 16, bold: true, color: C.text2, margin: 0, isTextBox: true, objectName: "sync-h" });
  const steps = [["Дата выполнения работ", S.flowChartMultidocument, C.accent1], ["Дата поставки МТР", S.rightArrow, C.accent2], ["Дата вовлечения / списания", S.downArrow, C.accent5]];
  steps.forEach((st, i) => {
    const y = 2.55 + i * 1.05;
    icon(s, 9.25, y, 0.7, st[1], st[2]);
    s.addText(st[0], { x: 10.1, y, w: 2.55, h: 0.7, fontSize: 14, color: C.text1, valign: "middle", margin: 0, isTextBox: true, objectName: nm("sync-t") });
    if (i < 2) s.addShape(S.line, { x: 9.6, y: y + 0.72, w: 0, h: 0.31, line: { color: C.accent4, width: 1.5, endArrowType: "triangle" }, objectName: nm("sync-arrow") });
  });
  s.addText("Совпадение трёх дат исключает «запас ожидания» между поставкой и работой", { x: 9.25, y: 5.75, w: 3.4, h: 0.8, fontSize: 12, italic: true, color: C.accent4, margin: 0, valign: "top", isTextBox: true, objectName: "sync-note" });
  s.addNotes("Перечень моделей — из проекта стратегии (направление «Гибкие модели обеспечения»). Критерии выбора (ABC/XYZ/VED-классы) — предлагаемая логика правил, её нужно согласовать с УМТО и закрепить в НМД. Синхронизация дат работ, поставки и списания — главный рычаг против запасов, которые лежат в ожидании начала работ.");
}

// ===== 7. Digital contour =====
{
  const s = content("Модель процесса", "ЦИФРОВОЙ КОНТУР", "От учёта к ежедневным рекомендациям ИИ-агентов");
  const L = [
    ["Данные", "1С Шерпа", "Полный набор аналитик для идентификации запаса; модуль УЗ во всех Обществах", S.flowChartMagneticDisk, C.text2],
    ["Аналитика", "Дашборд ДзиКС", "Вся аналитика онлайн; автоматический факторный анализ", S.pie, C.accent1],
    ["Контроль", "Промайн", "Индикаторы реагирования и контроля исполнения НМД", S.funnel, C.accent2],
    ["Действие", "MRP «Резерв» + ИИ-агенты", "Ежедневный анализ покрытия потребности запасами до контрактации", S.gear6, C.accent5],
  ];
  const cw = 2.85, g = 0.3;
  L.forEach((r, i) => {
    const x = 0.5 + i * (cw + g);
    card(s, x, 1.7, cw, 3.55);
    icon(s, x + 0.25, 1.95, 0.85, r[3], r[4]);
    s.addText(r[0].toUpperCase(), { x: x + 1.25, y: 2.05, w: cw - 1.4, h: 0.3, fontSize: 12, bold: true, color: C.accent4, margin: 0, isTextBox: true, objectName: nm("lay-k") });
    s.addText(r[1], { x: x + 1.25, y: 2.35, w: cw - 1.4, h: 0.55, fontSize: 15, bold: true, color: C.text2, margin: 0, valign: "top", isTextBox: true, objectName: nm("lay-h") });
    s.addText(r[2], { x: x + 0.25, y: 3.4, w: cw - 0.5, h: 1.85, fontSize: 14, color: C.text1, margin: 0, valign: "top", isTextBox: true, objectName: nm("lay-d") });
    if (i < 3) s.addShape(S.rightArrow, { x: x + cw + 0.04, y: 3.3, w: 0.22, h: 0.35, fill: { color: C.accent4 }, line: { type: "none" }, objectName: nm("lay-arrow") });
  });
  // automation block
  s.addShape(S.roundRect, { x: 0.5, y: 5.5, w: 12.33, h: 1.2, rectRadius: 0.08, fill: { color: C.text2 }, line: { type: "none" }, objectName: "auto-panel" });
  s.addText([
    { text: "Автоматизация ручных операций: ", options: { bold: true, color: C.background1 } },
    { text: "электронное ПДК · техаттестация и её результаты · сбор информации · факторный анализ", options: { color: C.background1 } },
  ], { x: 0.8, y: 5.6, w: 8.9, h: 1.0, fontSize: 15, margin: 0, valign: "middle", isTextBox: true, objectName: "auto-text" });
  s.addText([{ text: "−20 %", options: { fontSize: 30, bold: true, color: C.accent2, breakLine: true } }, { text: "трудозатрат", options: { fontSize: 13, color: C.background1 } }], { x: 10.2, y: 5.6, w: 2.4, h: 1.0, align: "right", margin: 0, valign: "middle", isTextBox: true, objectName: "auto-kpi" });
  s.addNotes("Логика контура: данные → аналитика → контроль → действие. Ключевое условие — полнота аналитик в 1С Шерпа; без неё ни дашборд, ни ИИ-агенты не дают надёжных рекомендаций. Целевой ориентир — более 70 % необходимых доработок ИТ-инструментов реализовано.");
}

// ===== 8. CC operating model =====
{
  const s = content("Модель процесса", "МОДЕЛЬ РАБОТЫ КОМПЕТЕНЦИОННОГО ЦЕНТРА", "Каждое отклонение доводится до подтверждённого эффекта");
  const st = ["Найти сигнал", "Сформировать гипотезу", "Проверить на данных", "Определить root cause", "Сформировать решение", "Сопроводить исполнение", "Измерить эффект", "Тиражировать"];
  const cw = 1.58, g = -0.04;
  st.forEach((t, i) => {
    const x = 0.5 + i * (cw + g);
    s.addText(String(i + 1), { shape: i === 0 ? S.homePlate : S.chevron, x, y: 1.7, w: cw, h: 0.6, fill: { color: i < 4 ? C.accent1 : i < 7 ? C.text2 : C.accent5 }, color: C.background1, fontSize: 18, bold: true, align: "center", valign: "middle", margin: 0, objectName: nm("step") });
    s.addText(t, { x: x + 0.08, y: 2.38, w: cw - 0.2, h: 0.6, fontSize: 12, bold: true, color: C.text2, align: "center", valign: "top", margin: 0, isTextBox: true, objectName: nm("step-t") });
  });
  s.addText("Анализ и диагностика · шаги 1–4", { x: 0.5, y: 3.0, w: 6.1, h: 0.3, fontSize: 12, color: C.accent1, bold: true, align: "center", margin: 0, isTextBox: true, objectName: "ph1" });
  s.addText("Решение и эффект · 5–7", { x: 6.6, y: 3.0, w: 4.6, h: 0.3, fontSize: 12, color: C.text2, bold: true, align: "center", margin: 0, isTextBox: true, objectName: "ph2" });
  s.addText("Масштаб · 8", { x: 11.25, y: 3.0, w: 1.55, h: 0.3, fontSize: 12, color: C.accent5, bold: true, align: "center", margin: 0, isTextBox: true, objectName: "ph3" });

  const roles = [
    ["Методолог", "Повторяющаяся проблема → изменение подходов, НМД, контроля"],
    ["Аналитик", "Закономерность → гипотеза → статистическая проверка → доказательство"],
    ["Цифровизация", "Доказанное правило → автоматический барьер, workflow, рекомендация"],
    ["Куратор Общества", "Отклонение → причина → действие → исполнение → обратная связь"],
    ["Перераспределение", "Потребность → запас Группы → техсогласование → вовлечение"],
    ["Главный менеджер", "Портфель → приоритет → эскалация → ресурс → подтверждение результата"],
  ];
  const rw = 4.0, rh = 1.2;
  roles.forEach((r, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.5 + col * (rw + 0.165), y = 3.45 + row * (rh + 0.18);
    card(s, x, y, rw, rh);
    s.addText(r[0], { x: x + 0.2, y: y + 0.15, w: rw - 0.4, h: 0.35, fontSize: 14, bold: true, color: C.text2, margin: 0, isTextBox: true, objectName: nm("role-h") });
    s.addText(r[1], { x: x + 0.2, y: y + 0.52, w: rw - 0.4, h: 0.7, fontSize: 13, color: C.text1, margin: 0, valign: "top", isTextBox: true, objectName: nm("role-d") });
  });
  s.addText("Письмо, презентация или выявленное отклонение без решения и проверки эффекта результатом не считаются", { x: 0.5, y: 6.38, w: 12.33, h: 0.5, fontSize: 14, italic: true, bold: true, color: C.accent3, margin: 0, valign: "middle", isTextBox: true, objectName: "cc-rule" });
  s.addNotes("Модель работы КЦ — из проекта стратегии. Восемь шагов цикла замыкаются на измерение эффекта и тиражирование; у каждой роли своя цепочка ответственности. Главный менеджер держит портфель инициатив и эскалирует отклонения.");
}

// ===== 9. Roadmap =====
pres.addSection({ title: "Реализация" });
{
  const s = content("Реализация", "ДОРОЖНАЯ КАРТА 2027–2030", "Четыре года: от фундамента к целевой модели");
  const X0 = 3.3, YW = 2.38, Y0 = 1.6;
  const years = [["2027", "Фундамент"], ["2028", "Масштабирование"], ["2029", "Автоматизация"], ["2030", "Целевая модель"]];
  years.forEach((y, i) => {
    const x = X0 + i * YW;
    s.addShape(S.rect, { x: x + 0.02, y: Y0, w: YW - 0.04, h: 0.75, fill: { color: i % 2 ? C.accent1 : C.text2 }, line: { type: "none" }, objectName: nm("yr-bg") });
    s.addText([{ text: y[0], options: { bold: true, fontSize: 16, breakLine: true } }, { text: y[1], options: { fontSize: 12 } }], { x: x + 0.02, y: Y0, w: YW - 0.04, h: 0.75, color: C.background1, align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: nm("yr-t") });
  });
  const streams = [
    ["Методология и НМД", [[0, 1, "Комплект НМД, полномочия"], [1, 4, "Контроль исполнения НМД, ИИ-чат-бот по методологии"]]],
    ["Планирование и гибкие модели", [[0, 2, "Сценарное планирование «гарант / не гарант»"], [2, 4, "Правила гибких моделей во всех Обществах"]]],
    ["ЕТП и проектирование", [[0, 3, "Унификация ассортимента, типовые проектные решения"], [3, 4, "Тиражирование"]]],
    ["ИТ, данные, ИИ-агенты", [[0, 1, "Модуль УЗ 1С Шерпа"], [1, 2, "Дашборд онлайн"], [2, 4, "ИИ-агенты в MRP «Резерв»"]]],
    ["Перераспределение и НВИ", [[0, 4, "6–8 млрд ₽ в год; уценка НВИ −10 %; реализация НВИ +10 %"]]],
    ["Компетенции и роли", [[0, 2, "Регулярное обучение по процессу"], [2, 4, "Роль эксперта по подпроцессу"]]],
  ];
  const rh = 0.55, rg = 0.08;
  const fills = [C.accent2, C.accent1];
  streams.forEach((r, i) => {
    const y = Y0 + 0.9 + i * (rh + rg);
    s.addShape(S.rect, { x: 0.5, y, w: 12.33, h: rh, fill: { color: i % 2 ? C.background1 : C.background2 }, line: { type: "none" }, objectName: nm("row-bg") });
    s.addText(r[0], { x: 0.6, y, w: 2.6, h: rh, fontSize: 13, bold: true, color: C.text2, margin: 0, valign: "middle", isTextBox: true, objectName: nm("row-h") });
    r[1].forEach((b, j) => {
      const x = X0 + b[0] * YW + 0.06, w = (b[1] - b[0]) * YW - 0.12;
      s.addText(b[2], { shape: S.roundRect, rectRadius: 0.06, x, y: y + 0.09, w, h: rh - 0.18, fill: { color: fills[j % 2] }, color: C.background1, fontSize: 12, align: "center", valign: "middle", margin: [0, 0.06, 0, 0.06], objectName: nm("bar") });
    });
  });
  const yM = Y0 + 0.9 + 6 * (rh + rg) + 0.02;
  s.addText("Контрольные точки", { x: 0.6, y: yM, w: 2.6, h: 0.5, fontSize: 13, bold: true, color: C.accent3, margin: 0, valign: "middle", isTextBox: true, objectName: "ms-h" });
  const ms = [[0, "Стратегия и КПЭ утверждены"], [1, "Модуль УЗ во всех Обществах"], [2, "> 70 % ИТ-доработок"], [3, "90 дней · НЭЗ −30 %"]];
  ms.forEach((m) => {
    const x = X0 + m[0] * YW;
    s.addShape(S.diamond, { x: x + 0.12, y: yM + 0.1, w: 0.3, h: 0.3, fill: { color: C.accent3 }, line: { type: "none" }, objectName: nm("ms") });
    s.addText(m[1], { x: x + 0.5, y: yM, w: YW - 0.55, h: 0.5, fontSize: 12, bold: true, color: C.text1, margin: 0, valign: "middle", isTextBox: true, objectName: nm("ms-t") });
  });
  s.addNotes("Дорожная карта — проект, сроки по направлениям нужно согласовать с владельцами направлений и ИТ-портфелем. Логика этапов: 2027 — фундамент (НМД, данные, планирование), 2028 — масштабирование на все Общества, 2029 — автоматизация и ИИ-агенты, 2030 — выход на целевые показатели.");
}

// ===== 10. Decisions =====
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Реализация" });
  s.addText("РЕШЕНИЯ ПРАВЛЕНИЯ", { placeholder: "kicker" });
  s.addText("Для запуска стратегии с 1 января 2027 года просим Правление", { placeholder: "title" });
  const dec = [
    "Утвердить стратегию развития процесса управления запасами МТР на 2027–2030 гг. и целевые ориентиры",
    "Включить оборачиваемость запасов и уровень НЭЗ в КПЭ руководителей Обществ с 2027 года",
    "Закрепить владельца сквозного процесса и мандат КЦ на эскалацию отклонений",
    "Утвердить приоритет доработок 1С Шерпа, Дашборда ДзиКС и ИИ-агентов в ИТ-портфеле 2027 года",
  ];
  dec.forEach((t, i) => {
    const y = 1.85 + i * 1.18;
    s.addShape(S.roundRect, { x: 0.5, y, w: 8.3, h: 1.0, rectRadius: 0.08, fill: { color: C.background1, transparency: 90 }, line: { type: "none" }, objectName: nm("dec-card") });
    s.addText(String(i + 1), { shape: S.ellipse, x: 0.72, y: y + 0.2, w: 0.6, h: 0.6, fill: { color: C.accent2 }, color: C.background1, bold: true, fontSize: 18, align: "center", valign: "middle", margin: 0, objectName: nm("dec-n") });
    s.addText(t, { x: 1.55, y: y + 0.08, w: 7.05, h: 0.84, fontSize: 16, color: C.background1, margin: 0, valign: "middle", isTextBox: true, objectName: nm("dec-t") });
  });
  // control panel
  s.addShape(S.roundRect, { x: 9.15, y: 1.85, w: 3.68, h: 4.54, rectRadius: 0.1, fill: { color: C.accent2 }, line: { type: "none" }, objectName: "ctrl-panel" });
  icon(s, 9.45, 2.15, 0.85, S.flowChartMultidocument, C.background1, { glyph: C.accent2 });
  s.addText("Контроль реализации", { x: 9.45, y: 3.2, w: 3.1, h: 0.45, fontSize: 18, bold: true, color: C.background1, margin: 0, isTextBox: true, objectName: "ctrl-h" });
  s.addText([
    { text: "Ежеквартальный отчёт Правлению", options: { bullet: true, breakLine: true } },
    { text: "Ежегодный пересмотр по циклу PDCA", options: { bullet: true, breakLine: true } },
    { text: "Оценка зрелости процесса по PEMM в 2027 и 2030 гг.", options: { bullet: true } },
  ], { x: 9.45, y: 3.75, w: 3.15, h: 2.45, fontSize: 14, color: C.background1, margin: 0, valign: "top", paraSpaceAfter: 8, isTextBox: true, objectName: "ctrl-list" });
  s.addText("Проект для обсуждения. Целевые значения и сроки подлежат согласованию с владельцами направлений.", { x: 0.5, y: 6.75, w: 11, h: 0.4, fontSize: 11, color: C.background2, margin: 0, isTextBox: true, objectName: "disclaimer" });
  s.addNotes("Формулировки решений — проект; согласовать с корпоративным секретарём и юридической службой перед включением в повестку. Мандат КЦ и владельца процесса закрепляется распорядительным документом.");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("written", OUT);
})();
