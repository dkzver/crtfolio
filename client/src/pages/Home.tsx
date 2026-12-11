import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Figma,
  Layers3,
  Menu,
  MousePointer2,
  Play,
  Plus,
  X,
} from "lucide-react";

type CaseStudy = {
  id: number;
  type: string;
  tag: string;
  title: string;
  summary: string;
  result: string;
  role: string;
  year: string;
  accent: string;
};

const cases: CaseStudy[] = [
  { id: 1, type: "Сайт", tag: "Web / B2B", title: "Norda — сайт технологической компании", summary: "Перевёл сложное B2B-предложение в ясную структуру для разных сегментов бизнеса.", result: "+34% глубины просмотра", role: "UX/UI · арт-дирекция", year: "2024", accent: "lime" },
  { id: 2, type: "Кабинет", tag: "Product / SaaS", title: "Flowdesk — личный кабинет команды", summary: "Собрал рабочий сценарий вокруг задач, статусов и прозрачной командной работы.", result: "−28% времени на поиск", role: "UX/UI · прототипирование", year: "2024", accent: "violet" },
  { id: 3, type: "Система", tag: "CRM / ERP", title: "Atlas — CRM для отдела продаж", summary: "Спроектировал сложную систему без перегруза: роли, воронка, аналитика и массовые действия.", result: "5 ролей · 42 сценария", role: "UX/UI · дизайн-система", year: "2023", accent: "blue" },
  { id: 4, type: "Продукт", tag: "Mobile / Product", title: "Metrica — продуктовая аналитика", summary: "Сделал данные читаемыми и помог команде видеть главное за один экран.", result: "+19 NPS за квартал", role: "UI · data visualization", year: "2023", accent: "coral" },
  { id: 5, type: "Система", tag: "Design system", title: "Core UI — библиотека интерфейсов", summary: "Синхронизировал макеты и разработку: токены, компоненты, состояния и правила адаптива.", result: "−40% времени сборки", role: "Lead design · handoff", year: "2022", accent: "yellow" },
  { id: 6, type: "Продукт", tag: "Banking / Mobile", title: "NOVA — мобильный банк без лишнего шума", summary: "Пересобрал главный финансовый сценарий: баланс, переводы и цели теперь считываются за секунды.", result: "−31% ошибок в переводах", role: "UX/UI · продуктовая концепция", year: "2024", accent: "navy" },
  { id: 7, type: "Сайт", tag: "Furniture / E-commerce", title: "Forma — цифровой салон мебели", summary: "Показал фактуру, размеры и сочетания так, чтобы выбор дивана начинался как вдохновение, а заканчивался заказом.", result: "+22% добавлений в корзину", role: "Art direction · e-commerce", year: "2023", accent: "sand" },
  { id: 8, type: "Сайт", tag: "Beauty / Booking", title: "Luma — beauty-пространство", summary: "Сделал запись на услугу короткой и человечной: мастер, настроение и свободное окно — на одном экране.", result: "2.4× больше онлайн-записей", role: "UX/UI · service design", year: "2024", accent: "pink" },
  { id: 9, type: "Продукт", tag: "Fitness / Mobile", title: "Pulse — тренировки, которые не бросают", summary: "Собрал мотивационный цикл вокруг маленьких побед, прогресса и понятного плана на неделю.", result: "+26% retention 30d", role: "UX/UI · motion direction", year: "2023", accent: "orange" },
  { id: 10, type: "Продукт", tag: "Mobile / Time tracking", title: "Tempo — учёт времени без таймера-надзирателя", summary: "Превратил рутину табелей и проектов в спокойный мобильный ритуал с умными подсказками.", result: "−17 мин на отчёт", role: "Product design · iOS", year: "2024", accent: "mint" },
  { id: 11, type: "Продукт", tag: "Finance / Mobile", title: "Balance — личные финансы с ясной картиной", summary: "Помог увидеть не только расходы, но и сценарии: куда уходят деньги, что можно изменить и зачем.", result: "+41% weekly active users", role: "UX/UI · data visualization", year: "2024", accent: "lavender" },
];

const filters = ["Все", "Сайты", "Системы", "Мобильные", "Lifestyle"];

function MiniDashboard({ accent = "lime" }: { accent?: string }) {
  return (
    <div className={`mini-dashboard ${accent}`}>
      <div className="mini-top"><span /><span /><span /><b>workspace / overview</b><i /></div>
      <div className="mini-body">
        <div className="mini-side"><strong>◎</strong><span /><span /><span /><span /><span /></div>
        <div className="mini-main"><div className="mini-kicker">OVERVIEW <em>↗</em></div><div className="mini-number">24,860 <small>+12.8%</small></div><div className="mini-chart"><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="mini-row"><span /><span /><span /></div></div>
      </div>
    </div>
  );
}

function CaseVisual({ index, accent }: { index: number; accent: string }) {
  if (index === 0) return <div className={`case-visual hero-visual ${accent}`}><div className="browser-bar"><span /><span /><span /><label>norda.studio</label></div><div className="hero-copy"><small>WE BUILD WHAT'S NEXT</small><strong>Ideas into<br /><i>systems.</i></strong><div className="hero-pill">Explore work <ArrowUpRight size={13} /></div></div><div className="hero-orb" /><div className="hero-grid" /></div>;
  if (index === 1) return <div className={`case-visual ${accent}`}><MiniDashboard accent={accent} /><div className="floating-card"><span>Weekly focus</span><b>86%</b><div><i /></div></div></div>;
  if (index === 2) return <div className={`case-visual ${accent}`}><div className="crm-window"><div className="crm-nav"><b>atlas</b><span>Dashboard</span><span>Pipeline</span><span>Reports</span></div><div className="crm-content"><small>PIPELINE / Q3</small><h4>Sales overview</h4><div className="crm-columns"><div><b>Lead</b><em>12</em><span>● Acme Corp</span><span>● Voxline</span></div><div><b>Qualified</b><em>8</em><span>● Norda</span><span>● Metrica</span></div><div><b>Won</b><em>4</em><span>● Hubble</span></div></div></div></div></div>;
  if (index === 3) return <div className={`case-visual ${accent}`}><div className="phone"><div className="phone-notch" /><small>Good morning, Kirill</small><b>Product health</b><div className="ring"><strong>82</strong><span>good</span></div><div className="phone-bars"><i /><i /><i /><i /><i /></div></div><div className="data-chip">↑ 19.4%<small>this month</small></div></div>;
  if (index === 4) return <div className={`case-visual ${accent}`}><div className="tokens"><span><i />Primary / 500</span><span><i />Surface / 100</span><span><i />Text / 900</span><span><i />Accent / 400</span></div><div className="component"><label>Button / Primary</label><button>Continue <ArrowUpRight size={13} /></button><div><b>Default</b><b>Hover</b><b>Disabled</b></div></div></div>;
  if (index === 5) return <div className={`case-visual ${accent}`}><div className="bank-app"><div className="bank-head"><span>NOVA / 09:41</span><i>•••</i></div><small>Общий баланс</small><strong>₽ 248 560<sup>42</sup></strong><div className="bank-actions"><b>↗<span>Перевести</span></b><b>＋<span>Пополнить</span></b><b>⌁<span>История</span></b></div><div className="bank-goal"><span>Цель / путешествие</span><b>68%</b><i><em /></i></div></div><div className="bank-orb" /></div>;
  if (index === 6) return <div className={`case-visual ${accent}`}><div className="furniture-copy"><small>FORMА / HOME OBJECTS</small><strong>Objects<br /><em>with a point.</em></strong><button>Смотреть коллекцию <ArrowUpRight size={13} /></button></div><div className="chair"><div className="chair-back" /><div className="chair-seat" /><div className="chair-leg one" /><div className="chair-leg two" /></div><div className="material-chip">bouclé / warm sand</div></div>;
  if (index === 7) return <div className={`case-visual ${accent}`}><div className="beauty-card"><div className="beauty-image" /><div className="beauty-info"><small>THIS WEEK / LUMA</small><strong>Find your<br /><em>glow.</em></strong><button>Записаться <ArrowUpRight size={13} /></button></div></div><div className="beauty-sticker">new<br />ritual</div></div>;
  if (index === 8) return <div className={`case-visual ${accent}`}><div className="fitness-phone"><div className="fitness-top"><span>07:24</span><i>pulse</i></div><small>Monday / Week 12</small><strong>Strong<br /><em>is a habit.</em></strong><div className="fitness-progress"><i /><b>4 / 5</b></div><span className="fitness-caption">weekly progress</span></div><div className="fitness-ring">+26%<small>retention</small></div></div>;
  if (index === 9) return <div className={`case-visual ${accent}`}><div className="tempo-app"><div className="tempo-top"><b>tempo</b><span>Today · 6h 42m</span></div><div className="tempo-time">02:18:36</div><button><Play size={13} fill="currentColor" /> Continue focus</button><div className="tempo-projects"><span><i /> Atlas / CRM <b>2h 04m</b></span><span><i /> Norda / website <b>1h 48m</b></span><span><i /> Admin <b>0h 52m</b></span></div></div><div className="tempo-badge">quiet<br />focus</div></div>;
  return <div className={`case-visual ${accent}`}><div className="finance-phone"><div className="finance-top"><span>Balance</span><i>⌁</i></div><small>Декабрь 2024</small><strong>₽ 84 240</strong><span className="finance-delta">+12.4% к прошлому месяцу</span><div className="finance-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="finance-row"><span>Продукты</span><b>₽ 12 480</b></div><div className="finance-row"><span>Дом</span><b>₽ 8 120</b></div></div><div className="finance-orbit" /></div>;
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("Все");
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleCases = useMemo(() => activeFilter === "Все" ? cases : cases.filter((item) => activeFilter === "Сайты" ? item.type === "Сайт" : activeFilter === "Системы" ? item.type === "Система" || item.type === "Кабинет" : activeFilter === "Мобильные" ? item.tag.includes("Mobile") : item.tag.includes("Furniture") || item.tag.includes("Beauty") || item.tag.includes("Fitness")), [activeFilter]);

  return (
    <div className="portfolio-shell">
      <nav className="topbar"><a className="wordmark" href="#top"><span>К</span>ирилл <b>Ц.</b></a><div className={`navlinks ${menuOpen ? "open" : ""}`}><a href="#work" onClick={() => setMenuOpen(false)}>Кейсы</a><a href="#process" onClick={() => setMenuOpen(false)}>Подход</a><a href="#about" onClick={() => setMenuOpen(false)}>Обо мне</a><a href="#contact" onClick={() => setMenuOpen(false)}>Контакты</a></div><a className="nav-cta" href="#contact">Обсудить проект <ArrowUpRight size={16} /></a><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button></nav>

      <main id="top">
        <section className="hero section-pad"><div className="hero-meta"><span className="eyebrow"><i /> UX/UI DESIGNER · MIDDLE / MIDDLE+</span><span className="availability">● открыт к новым проектам</span></div><div className="hero-heading"><h1>Проектирую <em>понятные</em><br />системы для сложных задач.</h1><div className="hero-side"><p>От первого вопроса к бизнесу до аккуратного handoff в разработку. Делаю интерфейсы, которыми легко пользоваться и приятно владеть.</p><a className="text-link" href="#work">Смотреть кейсы <ArrowDownRight size={17} /></a></div></div><div className="hero-bottom"><div className="hero-stat"><strong>8+</strong><span>лет в дизайне</span></div><div className="hero-stat"><strong>30</strong><span>запущенных проектов</span></div><div className="hero-stat"><strong>5</strong><span>типов продуктов</span></div><div className="scroll-hint"><span>scroll to explore</span><ArrowDownRight size={18} /></div></div></section>

        <section id="work" className="work section-pad"><div className="section-intro"><div><span className="section-index">01 / SELECTED WORK</span><h2>Работа, которая<br /><em>работает.</em></h2></div><p>Избранные проекты, где дизайн помог бизнесу стать яснее, а пользователям — быстрее достигать цели.</p></div><div className="filter-row">{filters.map((filter) => <button key={filter} className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div><div className="case-grid">{visibleCases.map((item, idx) => <article className={`case-card case-${item.id}`} key={item.id} onClick={() => setSelected(item)}><CaseVisual index={item.id - 1} accent={item.accent} /><div className="case-info"><div><span className="case-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.summary}</p></div><div className="case-footer"><span>{item.result}</span><ChevronRight size={18} /></div></div></article>)}</div></section>

        <section id="process" className="process section-pad"><div className="section-intro"><div><span className="section-index">02 / HOW I WORK</span><h2>Дизайн — это<br /><em>система решений.</em></h2></div><p>Не начинаю с красивого экрана. Начинаю с правильного вопроса, собираю контекст и только потом нахожу форму.</p></div><div className="process-grid"><div className="process-card featured"><span className="process-no">01</span><MousePointer2 size={20} /><h3>Понимаю контекст</h3><p>Интервью, аудит, карта процессов и задач. Фиксирую, что действительно влияет на продукт.</p><span className="process-note">discovery / research</span></div><div className="process-card"><span className="process-no">02</span><Layers3 size={20} /><h3>Собираю структуру</h3><p>Сценарии, user flow, информационная архитектура и прототипы без лишнего шума.</p><span className="process-note">ux / structure</span></div><div className="process-card"><span className="process-no">03</span><Figma size={20} /><h3>Довожу до системы</h3><p>UI-концепция, компоненты, адаптивы, состояния и понятный handoff для команды.</p><span className="process-note">ui / delivery</span></div></div><div className="principles"><span>меньше когнитивной нагрузки</span><span>больше ясности в каждом состоянии</span><span>дизайн, который можно развивать</span></div></section>

        <section className="system-section section-pad"><div className="system-copy"><span className="section-index">03 / SYSTEMS THINKING</span><h2>Красивый экран —<br />только <em>начало.</em></h2><p>Сильный интерфейс выдерживает рост продукта: новые роли, сценарии, контент и десятки состояний. Поэтому я проектирую не страницы, а систему.</p><div className="system-list"><span><Check size={16} /> компоненты и токены</span><span><Check size={16} /> адаптивные правила</span><span><Check size={16} /> состояния и edge cases</span><span><Check size={16} /> документация для разработки</span></div></div><div className="system-board"><div className="board-top"><span>core ui / 2024</span><span>↗ figma library</span></div><div className="board-title">Design<br /><em>tokens.</em></div><div className="board-palette"><i /><i /><i /><i /><i /></div><div className="board-components"><div><small>TYPOGRAPHY</small><b>Ag Aa 01</b><span>Manrope / 48 / 1.05</span></div><div><small>COMPONENT</small><button>Button <ArrowUpRight size={13} /></button></div></div></div></section>

        <section id="about" className="about section-pad"><div><span className="section-index">04 / A LITTLE ABOUT ME</span><h2>Думаю как дизайнер,<br />говорю на языке <em>команды.</em></h2></div><div className="about-copy"><p>Мне нравится находить порядок в сложном. Я умею объяснять решения, принимать обратную связь и оставаться внимательным к деталям — от первого фрейма до финального пикселя.</p><div className="tool-tags"><span>Figma</span><span>Photoshop</span><span>Illustrator</span><span>FigJam</span><span>Notion</span><span>Zeroheight</span></div><a className="text-link" href="#contact">Скачать резюме <ArrowUpRight size={17} /></a></div></section>

        <section id="contact" className="contact section-pad"><div className="contact-top"><span className="section-index">05 / LET'S TALK</span><span className="contact-mark">✳</span></div><h2>Есть сложная задача?<br /><em>Давайте разберёмся.</em></h2><div className="contact-bottom"><p>Открыт к продуктовым задачам, системам и командам, где дизайн — часть разговора о бизнесе.</p><a className="contact-link" href="mailto:dkrstudio@gmail.com">dkrstudio@gmail.com <ArrowUpRight size={18} /></a></div></section>
      </main>
      <footer><span>© 2026 Кирилл Циркунов</span><span>UX/UI designer · Владивосток / remote</span><span>made with intention <i>●</i></span></footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="case-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)}><X size={20} /></button><CaseVisual index={selected.id - 1} accent={selected.accent} /><div className="modal-content"><span className="case-tag">{selected.tag} · {selected.year}</span><h2>{selected.title}</h2><p className="modal-lead">{selected.summary}</p><div className="modal-cols"><div><small>РОЛЬ</small><b>{selected.role}</b></div><div><small>РЕЗУЛЬТАТ</small><b>{selected.result}</b></div><div><small>ПРОЦЕСС</small><b>Исследование → структура → UI → handoff</b></div></div><div className="modal-steps"><span><i>01</i> Задача</span><span><i>02</i> Решение</span><span><i>03</i> Эффект</span></div></div></div></div>}
    </div>
  );
}
