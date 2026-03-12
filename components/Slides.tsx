import React from 'react';
import { SlideProps } from '../types';
import { SectionTitle, Card, SlideHeader, MetricCard, WDLogo, Tag } from './UI';
import { BarChart3, Clock, Users, CheckCircle, Zap, Layout, DollarSign, Calendar, BookOpen, Monitor } from 'lucide-react';

const TOTAL = 10;

/* ─── Slide 1: Title ─── */
const SlideTitle: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full wd-gradient-bg flex flex-col p-8 md:p-10 pb-20 overflow-hidden">
    {isActive && (
      <>
        <div className="anim-fade-up">
          <WDLogo className="h-7 md:h-9" />
        </div>

        <div className="flex-1 flex items-center">
          <h1 className="font-display text-[7rem] md:text-[11rem] leading-[0.85] uppercase text-wd-dark tracking-tight anim-fade-up-d1 w-full">
            Digital<br/>Transformation<br/>Итоги февраля
          </h1>
        </div>

        <div className="flex gap-12 text-sm anim-fade-up-d3 mt-4">
          <div><span className="text-black/40 text-xs">Формат:</span><br/><span className="font-semibold">All Team Meeting</span></div>
          <div><span className="text-black/40 text-xs">Период:</span><br/><span className="font-semibold">10 фев — 10 мар 2026</span></div>
          <div><span className="text-black/40 text-xs">Подразделение:</span><br/><span className="font-semibold">Digital Transformation</span></div>
        </div>
      </>
    )}
  </div>
);

/* ─── Slide 2: Quick Win — Nestle ─── */
const SlideNestle: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full flex flex-col px-10 md:px-14 pt-6 pb-16 bg-white spray-bg">
    {isActive && (
      <>
        <SlideHeader tag="Quick Win #1" slideNum={4} total={TOTAL} />
        <SectionTitle className="mb-2 anim-fade-up">Nestle — Ретроспектива<br/>контент-стратегии 2025</SectionTitle>
        <p className="text-wd-gray text-sm mb-4 anim-fade-up-d1">Полный аналитический отчёт по Instagram: рост аудитории, контент-микс, вовлечённость, зоны роста. Подготовлено для контент-фабрики.</p>
        <div className="flex-1 flex items-center justify-center anim-scale-d1">
          <img src={`${import.meta.env.BASE_URL}nestle-analytics.png`} alt="Nestle — Ретроспектива контент-стратегии 2025" className="max-h-full max-w-full object-contain rounded-xl shadow-2xl border border-gray-200" />
        </div>
      </>
    )}
  </div>
);

/* ─── Slide 3: Quick Win — Яндекс Плюс ─── */
const SlideYandex: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full flex flex-col px-10 md:px-14 pt-6 pb-16 bg-white spray-right">
    {isActive && (
      <>
        <SlideHeader tag="Quick Win #2" slideNum={5} total={TOTAL} />
        <SectionTitle className="mb-2 anim-fade-up">Яндекс Плюс —<br/>Анализ каналов коммуникации</SectionTitle>
        <p className="text-wd-gray text-sm mb-4 anim-fade-up-d1">Эффективность каналов: ТГ-каналы, блогеры, СМИ, YouTube. 1 137 публикаций, янв 2025 — янв 2026. Подготовлено для контент-фабрики.</p>
        <div className="flex-1 flex items-center justify-center anim-scale-d1">
          <img src={`${import.meta.env.BASE_URL}yandex-analytics.png`} alt="Яндекс Плюс — Анализ каналов коммуникации" className="max-h-full max-w-full object-contain rounded-xl shadow-2xl border border-gray-200" />
        </div>
      </>
    )}
  </div>
);

/* ─── Slide 4: WEAnalytics — что это ─── */
const SlideWEAnalytics: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full flex flex-col px-10 md:px-14 pt-6 pb-16 bg-white spray-left">
    {isActive && (
      <>
        <SlideHeader tag="Продукт" slideNum={2} total={TOTAL} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
          <div className="flex flex-col justify-center">
            <SectionTitle className="mb-3 anim-fade-up">WEAnalytics</SectionTitle>
            <p className="text-wd-gray mb-6 anim-fade-up-d1">Внутренняя платформа аналитики We Digital. Единый дашборд: загрузка команды, планирование ресурсов, экономика проектов.</p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <MetricCard value="23" label="Активных сотрудника" accent delay="0.1s" />
              <MetricCard value="Live" label="Запущено 7 марта" accent delay="0.2s" />
              <MetricCard value="$0" label="Доп. расходов" delay="0.25s" />
              <MetricCard value="7 дней" label="От идеи до запуска" delay="0.3s" />
            </div>

            <div className="space-y-2 anim-fade-up-d3">
              {[
                { icon: Clock, text: 'Учёт времени и утилизация команды' },
                { icon: Calendar, text: 'Планёрка — распределение ресурсов на неделю' },
                { icon: DollarSign, text: 'Экономика проектов — P&L и маржинальность' },
                { icon: Users, text: 'HR — отпуска, переработки, загрузка' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <item.icon className="text-wd-purple flex-shrink-0" size={16} />
                  <span className="text-sm text-wd-dark">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center anim-scale-d2">
            <img src={`${import.meta.env.BASE_URL}weanalytics-planner.png`} alt="WEAnalytics — Планёрка" className="max-h-full max-w-full object-contain rounded-xl shadow-2xl border border-gray-200" />
          </div>
        </div>
      </>
    )}
  </div>
);

/* ─── Slide 4: Модули WEAnalytics ─── */
const SlideModules: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full flex flex-col justify-center px-12 md:px-16 pb-16 bg-white">
    {isActive && (
      <>
        <SlideHeader tag="Модули" slideNum={3} total={TOTAL} />
        <SectionTitle className="mb-8 anim-fade-up">Что внутри<br/>платформы</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card accent className="anim-fade-up-d1">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-wd-purple/10 flex items-center justify-center">
                <BarChart3 className="text-wd-purple" size={20} />
              </div>
              <div>
                <h3 className="font-bold">Production Dashboard</h3>
                <span className="text-xs text-green-600 font-medium">Работает</span>
              </div>
            </div>
            <p className="text-sm text-wd-gray mb-3">Утилизация команды, часы по проектам, тренды за любой период. Данные из Airtable, обновление каждый час.</p>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 bg-wd-light rounded">Утилизация</span>
              <span className="text-xs px-2 py-1 bg-wd-light rounded">По отделам</span>
              <span className="text-xs px-2 py-1 bg-wd-light rounded">Тренды</span>
            </div>
          </Card>

          <Card accent className="anim-fade-up-d2">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-wd-purple/10 flex items-center justify-center">
                <Calendar className="text-wd-purple" size={20} />
              </div>
              <div>
                <h3 className="font-bold">Planner / Планёрка</h3>
                <span className="text-xs text-green-600 font-medium">Работает</span>
              </div>
            </div>
            <p className="text-sm text-wd-gray mb-3">Планирование загрузки на неделю. Менеджер видит кто свободен, распределяет ресурсы. Заменяет пятничную таблицу.</p>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 bg-wd-light rounded">Недельный план</span>
              <span className="text-xs px-2 py-1 bg-wd-light rounded">Drag & Drop</span>
            </div>
          </Card>

          <Card className="anim-fade-up-d3">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <DollarSign className="text-blue-600" size={20} />
              </div>
              <div>
                <h3 className="font-bold">Finance Module</h3>
                <span className="text-xs text-blue-600 font-medium">В разработке</span>
              </div>
            </div>
            <p className="text-sm text-wd-gray mb-3">Рентабельность проектов: бюджет vs затраченные часы. Прозрачная экономика для руководства.</p>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 bg-wd-light rounded">P&L проектов</span>
              <span className="text-xs px-2 py-1 bg-wd-light rounded">Маржинальность</span>
            </div>
          </Card>

          <Card className="anim-fade-up-d4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Users className="text-blue-600" size={20} />
              </div>
              <div>
                <h3 className="font-bold">HR Module</h3>
                <span className="text-xs text-blue-600 font-medium">В разработке</span>
              </div>
            </div>
            <p className="text-sm text-wd-gray mb-3">Отпуска, больничные, переработки. Нагрузка по сотрудникам. Прозрачность для HR и менеджмента.</p>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-1 bg-wd-light rounded">Листы отпусков</span>
              <span className="text-xs px-2 py-1 bg-wd-light rounded">Переработки</span>
            </div>
          </Card>
        </div>
      </>
    )}
  </div>
);

/* ─── Slide 6: Автоматизация и инструменты ─── */
const SlideTraining: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full flex flex-col justify-center px-12 md:px-16 pb-20 bg-white spray-bg">
    {isActive && (
      <>
        <SlideHeader tag="Инструменты" slideNum={6} total={TOTAL} />
        <SectionTitle className="mb-10 anim-fade-up">Автоматизация<br/>и инструменты</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card accent className="anim-fade-up-d1 !p-8">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-xl bg-wd-purple/10 flex items-center justify-center">
                <BookOpen className="text-wd-purple" size={28} />
              </div>
              <h3 className="font-bold text-xl">TLDV</h3>
            </div>
            <p className="text-base text-wd-gray mb-5">Автотранскрипция всех встреч. Обучение PM-отдела проведено.</p>
            <div className="p-4 bg-wd-purple/5 rounded-xl">
              <p className="text-sm text-wd-dark"><span className="font-bold text-wd-purple">100%</span> встреч с записью и протоколом</p>
            </div>
          </Card>

          <Card className="anim-fade-up-d2 !p-8">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-xl bg-wd-purple/10 flex items-center justify-center">
                <Zap className="text-wd-purple" size={28} />
              </div>
              <h3 className="font-bold text-xl">Битрикс CRM</h3>
            </div>
            <p className="text-base text-wd-gray mb-5">Автоматизация воронки: от запроса до тендера. Интеграция с Notion базой знаний.</p>
            <div className="flex gap-2">
              <span className="text-sm px-3 py-1.5 bg-wd-light rounded-lg">Воронка</span>
              <span className="text-sm px-3 py-1.5 bg-wd-light rounded-lg">Notion sync</span>
            </div>
          </Card>

          <Card className="anim-fade-up-d3 !p-8">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-xl bg-wd-purple/10 flex items-center justify-center">
                <Layout className="text-wd-purple" size={28} />
              </div>
              <h3 className="font-bold text-xl">WeTracker</h3>
            </div>
            <p className="text-base text-wd-gray mb-5">Telegram Mini App для учёта времени. Стабильно работает, вся команда пользуется ежедневно.</p>
            <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
              <p className="text-sm text-green-700 font-medium">v1.9.0 — стабильная версия</p>
            </div>
          </Card>
        </div>
      </>
    )}
  </div>
);

/* ─── Slide 8: Обучение Claude ─── */
const SlideClaude: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full flex flex-col px-12 md:px-16 pt-8 pb-20 bg-white spray-left">
    {isActive && (
      <>
        <SlideHeader tag="Обучение" slideNum={7} total={TOTAL} />
        <div className="flex items-start justify-between mb-8">
          <SectionTitle className="anim-fade-up">Курс по работе<br/>с Claude Code</SectionTitle>
          <div className="flex gap-4 anim-fade-up-d1 mt-3">
            <div className="text-center px-6 py-3 bg-wd-purple/5 rounded-2xl border border-wd-purple/15">
              <div className="font-display text-4xl text-wd-purple">6</div>
              <div className="text-xs text-wd-gray uppercase tracking-wider">недель</div>
            </div>
            <div className="text-center px-6 py-3 bg-wd-purple/5 rounded-2xl border border-wd-purple/15">
              <div className="font-display text-4xl text-wd-purple">80%</div>
              <div className="text-xs text-wd-gray uppercase tracking-wider">практика</div>
            </div>
            <div className="text-center px-6 py-3 bg-wd-purple/5 rounded-2xl border border-wd-purple/15">
              <div className="font-display text-4xl text-wd-purple">6</div>
              <div className="text-xs text-wd-gray uppercase tracking-wider">занятий</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 flex-1">
          {[
            {
              num: '01',
              title: 'Основы',
              weeks: 'Недели 1-2',
              color: 'bg-wd-purple',
              items: ['Как правильно ставить задачи AI', 'Работа с файлами, контекстом, проектами', 'Практика на реальных рабочих задачах'],
            },
            {
              num: '02',
              title: 'Интеграция',
              weeks: 'Недели 3-4',
              color: 'bg-wd-pink',
              items: ['Claude + Google Sheets = авто-отчёты', 'Claude + Notion = база знаний отвечает', 'Мониторинг конкурентов и трендов'],
            },
            {
              num: '03',
              title: 'Автоматизация',
              weeks: 'Недели 5-6',
              color: 'bg-wd-magenta',
              items: ['Контент-анализ как для Nestle (30+ слайдов)', 'Персонализация КП под каждого клиента', 'Свой рабочий пайплайн — работает без тебя'],
            },
          ].map((module, i) => (
            <Card accent key={i} className={`anim-fade-up-d${i + 1} flex flex-col`}>
              <div className="flex items-center gap-3 mb-4">
                <span className={`text-sm font-bold text-white ${module.color} px-3 py-1.5 rounded-xl`}>{module.num}</span>
                <div>
                  <h3 className="font-bold text-lg leading-tight">{module.title}</h3>
                  <span className="text-xs text-wd-muted">{module.weeks}</span>
                </div>
              </div>
              <div className="space-y-3">
                {module.items.map((item, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-wd-purple/40 flex-shrink-0 mt-1.5" />
                    <span className="text-sm text-wd-dark">{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 bg-green-50 border border-green-200 rounded-2xl anim-fade-up-d3">
            <div className="text-base font-bold text-green-700 mb-1">70% оплачивает компания</div>
            <div className="text-sm text-green-600">200-300 тыс сум за курс + подписка Claude на месяц</div>
          </div>

          <div className="p-5 bg-wd-purple/5 border border-wd-purple/15 rounded-2xl anim-fade-up-d4">
            <h4 className="font-bold text-sm mb-3 text-wd-dark">Кому подходит</h4>
            <div className="space-y-1.5">
              {['Менеджеры — КП, отчёты, стратегии', 'Influence — подбор блогеров, ТЗ, аналитика', 'PM — протоколы, оценка сроков, статусы'].map((item, j) => (
                <div key={j} className="flex items-center gap-2">
                  <CheckCircle size={14} className="text-wd-purple flex-shrink-0" />
                  <span className="text-sm text-wd-dark">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 bg-wd-dark rounded-2xl text-white anim-fade-up-d5 flex flex-col justify-center">
            <p className="text-base font-bold mb-2">Результат для каждого</p>
            <p className="text-sm text-white/70">Рабочая автоматизация под вашу роль. Экономия 5-10 часов в неделю.</p>
          </div>
        </div>
      </>
    )}
  </div>
);

/* ─── Slide 7: Планы на март ─── */
const SlidePlans: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full flex flex-col justify-center px-12 md:px-16 pb-16 bg-white spray-left">
    {isActive && (
      <>
        <SlideHeader tag="Планы" slideNum={8} total={TOTAL} />
        <SectionTitle className="mb-8 anim-fade-up">Март 2026</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            {[
              { priority: 'HIGH', title: 'WEAnalytics: доработка по ОС', desc: 'Сбор обратной связи от команды после софт-лаунча. Finance модуль, HR модуль, экспорт отчётов.', status: 'В работе' },
              { priority: 'HIGH', title: 'Прозрачная экономика проектов', desc: 'Рентабельность каждого проекта. Данные для решений: какие проекты прибыльны, где теряем.', status: 'Дедлайн: 20 мар' },
              { priority: 'HIGH', title: 'Автоматизация процессов', desc: 'Битрикс воронка, персонализация КП, карта данных компании. 3+ новых автоматизации.', status: 'В работе' },
              { priority: 'MED', title: 'AI обучение сотрудников', desc: 'Курс по Claude и AI-инструментам для менеджеров. Практические сессии.', status: 'Набор группы' },
            ].map((item, i) => (
              <Card key={i} className={`anim-fade-up-d${i + 1}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${item.priority === 'HIGH' ? 'bg-red-50 text-red-600' : 'bg-yellow-50 text-yellow-700'}`}>
                      {item.priority}
                    </span>
                    <h3 className="font-bold text-sm">{item.title}</h3>
                  </div>
                  <span className="text-[10px] text-wd-muted whitespace-nowrap">{item.status}</span>
                </div>
                <p className="text-xs text-wd-gray">{item.desc}</p>
              </Card>
            ))}
          </div>

          <div className="space-y-5">
            <Card accent className="anim-fade-up-d2">
              <h3 className="font-bold mb-4">Ключевые метрики Q1</h3>
              <div className="space-y-3">
                {[
                  { metric: 'WEAnalytics', target: 'Запущен для команды', done: true },
                  { metric: 'Influence Platform', target: 'MVP для 20 клиентов', done: true },
                  { metric: 'Автотранскрипция', target: '100% встреч', done: true },
                  { metric: 'Экономика проектов', target: 'Прозрачность P&L', done: false },
                  { metric: 'AI обучение', target: 'Курс для менеджеров', done: false },
                  { metric: 'Data Map', target: 'Карта процессов', done: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {item.done ? (
                        <CheckCircle size={14} className="text-green-500" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-300" />
                      )}
                      <span className={`text-sm ${item.done ? 'text-wd-dark' : 'text-wd-gray'}`}>{item.metric}</span>
                    </div>
                    <span className={`text-xs ${item.done ? 'text-green-600 font-medium' : 'text-wd-muted'}`}>{item.target}</span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="p-4 bg-wd-purple/5 border border-wd-purple/15 rounded-xl anim-fade-up-d3">
              <p className="text-sm text-wd-dark font-medium">
                <span className="text-wd-purple font-bold">Фокус марта:</span> Довести WEAnalytics до полноценного инструмента управления. Экономика проектов + HR данные = основа для решений.
              </p>
            </div>
          </div>
        </div>
      </>
    )}
  </div>
);

/* ─── Slide 9: Итоги — что оцифровали ─── */
const SlideDashboard: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full flex flex-col justify-center px-12 md:px-16 pb-16 bg-white spray-bg">
    {isActive && (
      <>
        <SlideHeader tag="Итоги" slideNum={9} total={TOTAL} />
        <SectionTitle className="mb-8 anim-fade-up">Что оцифровали<br/>за месяц</SectionTitle>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <MetricCard value="23" label="Активных сотрудника в WEAnalytics" accent delay="0.1s" />
          <MetricCard value="2" label="Клиентских аналитических отчёта" delay="0.15s" />
          <MetricCard value="$4 800" label="Экономия в год (Airtable → WEAnalytics)" accent delay="0.2s" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Card accent className="anim-fade-up-d2">
            <h3 className="font-bold mb-4">Запущено</h3>
            <div className="space-y-3">
              {[
                'WEAnalytics — платформа аналитики и планирования',
                'Планёрка продакшн — перенесена в WEAnalytics',
                'PostgreSQL миграция — уход от Airtable ($400/мес)',
                'Nestle — ретроспектива контент-стратегии (30+ слайдов)',
                'Яндекс Плюс — анализ каналов коммуникации',
                'Influence Platform — MVP запущен для клиентов',
                'TLDV — автотранскрипция 100% встреч',
                'WeTracker v1.9 — стабильная версия тайм-трекера',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-wd-dark">{item}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="anim-fade-up-d3">
            <h3 className="font-bold mb-4">В работе (март)</h3>
            <div className="space-y-3">
              {[
                'Finance модуль — рентабельность проектов',
                'HR модуль — отпуска и переработки',
                'Битрикс — автоматизация воронки',
                'AI обучение — курс для менеджеров',
                'Data Map — карта процессов компании',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-wd-purple/40 flex-shrink-0 mt-0.5" />
                  <span className="text-wd-gray">{item}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </>
    )}
  </div>
);

/* ─── Slide 10: Загрузка команды (WeTracker data) ─── */

type EmployeeRow = { name: string; hours: number; pct: number; note?: string };

const barColor = (pct: number) =>
  pct >= 95 ? 'bg-green-500' : pct >= 80 ? 'bg-green-400' : pct >= 60 ? 'bg-blue-400' : pct >= 40 ? 'bg-yellow-400' : 'bg-red-400';

const pctColor = (pct: number) =>
  pct >= 95 ? 'text-green-600' : pct >= 80 ? 'text-green-600' : pct >= 60 ? 'text-blue-600' : pct >= 40 ? 'text-yellow-600' : 'text-red-500';

const NORM = 160; // 20 рабочих дней × 8ч

const managers: EmployeeRow[] = [
  { name: 'Эльмас', hours: 129.2, pct: 124, note: 'отпуск 7д' },
  { name: 'Карина', hours: 193.6, pct: 121 },
  { name: 'Виктория Б.', hours: 193.9, pct: 121 },
  { name: 'Мафтуна', hours: 190.0, pct: 119 },
  { name: 'Севара', hours: 183.4, pct: 115 },
  { name: 'Юлиана', hours: 176.9, pct: 111 },
  { name: 'Наргиз', hours: 159.2, pct: 100 },
  { name: 'Камила', hours: 156.7, pct: 98 },
  { name: 'Боня', hours: 74.5, pct: 93, note: '0.5 ставки' },
  { name: 'Азиза', hours: 137.3, pct: 86 },
  { name: 'Марина Т.', hours: 136.7, pct: 85 },
  { name: 'Анастасия', hours: 129.5, pct: 81 },
  { name: 'Марина Д.', hours: 85.4, pct: 53 },
];

const production: EmployeeRow[] = [
  { name: 'Тимур', hours: 158.4, pct: 104, note: 'отпуск' },
  { name: 'Александра', hours: 157.3, pct: 98 },
  { name: 'Мадина', hours: 153.8, pct: 96 },
  { name: 'Сардор', hours: 148.1, pct: 93 },
  { name: 'Екатерина', hours: 70.6, pct: 80, note: 'с 23 фев' },
  { name: 'Рамиля', hours: 98.3, pct: 77, note: 'с 16 фев' },
  { name: 'Саида', hours: 118.0, pct: 74 },
];

const totalHours = [...managers, ...production].reduce((s, e) => s + e.hours, 0);
const managersTotal = managers.reduce((s, e) => s + e.hours, 0);
const productionTotal = production.reduce((s, e) => s + e.hours, 0);

const UtilBar: React.FC<{ row: EmployeeRow; maxPct?: number }> = ({ row, maxPct = 120 }) => (
  <div className="flex items-center gap-3 h-[30px]">
    <span className="text-sm w-[90px] text-right truncate text-wd-dark font-semibold">{row.name}</span>
    <div className="flex-1 h-[18px] bg-gray-100 rounded-full overflow-hidden relative">
      <div className={`h-full rounded-full ${barColor(row.pct)} transition-all`} style={{ width: `${Math.min(100, (row.pct / maxPct) * 100)}%` }} />
    </div>
    <span className={`text-sm font-bold w-[42px] text-right ${pctColor(row.pct)}`}>{row.pct}%</span>
    <span className="text-xs text-wd-muted w-[40px] text-right">{row.hours}ч</span>
    {row.note && <span className="text-[10px] text-yellow-600 bg-yellow-50 px-1.5 py-0.5 rounded">{row.note}</span>}
  </div>
);

const SlideUtilization: React.FC<SlideProps> = ({ isActive }) => (
  <div className="h-full flex flex-col px-10 md:px-14 pt-6 pb-16 bg-white">
    {isActive && (
      <>
        <div className="flex items-start justify-between mb-5">
          <div>
            <SlideHeader tag="WeTracker — отчёт" slideNum={10} total={TOTAL} />
            <h2 className="font-display text-[4rem] leading-[0.9] uppercase text-wd-dark tracking-tight anim-fade-up">Загрузка команды</h2>
          </div>
          <div className="flex gap-4 items-center anim-fade-up-d1 mt-4">
            <div className="text-sm text-wd-muted"><span className="font-bold text-wd-dark text-base">20</span> раб. дней</div>
            <div className="text-sm text-wd-muted"><span className="font-bold text-wd-dark text-base">{NORM}ч</span> норма</div>
            <div className="px-4 py-2 border-2 border-wd-purple/30 rounded-xl">
              <span className="font-bold text-wd-purple text-lg">{totalHours.toFixed(1)}ч</span>
              <span className="text-xs text-wd-muted ml-1">всего</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1 overflow-hidden">
          {/* Менеджеры */}
          <div className="anim-fade-left">
            <div className="flex items-baseline gap-3 mb-4">
              <h3 className="font-bold text-lg">Менеджеры</h3>
              <span className="text-sm text-wd-muted">{managersTotal.toFixed(1)}ч</span>
            </div>
            <div className="space-y-[2px]">
              {managers.map((row, i) => <UtilBar key={i} row={row} />)}
            </div>
          </div>

          {/* Production */}
          <div className="anim-fade-right">
            <div className="flex items-baseline gap-3 mb-4">
              <h3 className="font-bold text-lg">Production</h3>
              <span className="text-sm text-wd-muted">{productionTotal.toFixed(1)}ч</span>
              <span className="text-xs px-2.5 py-1 bg-yellow-50 text-yellow-700 rounded-full font-medium">37% внутренних</span>
            </div>
            <div className="space-y-[2px]">
              {production.map((row, i) => <UtilBar key={i} row={row} />)}
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-xl text-center anim-fade-up-d3">
          <span className="text-xs text-wd-muted">Период: 10 фев — 10 мар 2026 | Данные из WeTracker | Норма 8ч/день</span>
        </div>
      </>
    )}
  </div>
);

/* ─── Export All ─── */
export const ALL_SLIDES: React.FC<SlideProps>[] = [
  SlideTitle,
  SlideWEAnalytics,
  SlideModules,
  SlideNestle,
  SlideYandex,
  SlideTraining,
  SlideClaude,
  SlidePlans,
  SlideDashboard,
  SlideUtilization,
];
