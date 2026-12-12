import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { NeonIcon } from './NeonIcon';

type Item = { id: string; label: string };

const Connector: React.FC<{ active: boolean; vertical?: boolean }> = ({ active, vertical }) => (
  <svg
    aria-hidden="true"
    viewBox={vertical ? '0 0 24 56' : '0 0 72 24'}
    className={vertical ? 'mx-auto h-12 w-6 shrink-0' : 'hidden md:block h-8 w-16 shrink-0 self-center'}
  >
    <line
      x1={vertical ? 12 : 2}
      y1={vertical ? 2 : 12}
      x2={vertical ? 12 : 70}
      y2={vertical ? 54 : 12}
      strokeWidth="2.5"
      strokeLinecap="round"
      className={`connection-line ${active ? 'connection-line-active connection-pulse' : ''}`}
    />
  </svg>
);

const Chip: React.FC<{ active: boolean; icon: string; children: React.ReactNode }> = ({ active, icon, children }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-sm leading-snug ${
        active
        ? 'border-cyan-300 bg-cyan-400/15 text-cyan-50 shadow-[0_0_18px_rgba(34,211,238,0.28)]'
        : 'border-white/15 bg-white/5 text-slate-200'
    }`}
  >
    <NeonIcon name={icon} size="xs" active={active} />
    {children}
  </span>
);

const Stage: React.FC<{
  title: string;
  icon: string;
  items: Item[];
  activeIds: string[];
  stageActive?: boolean;
  note?: React.ReactNode;
}> = ({ title, icon, items, activeIds, stageActive, note }) => {
  const active = stageActive ?? items.some((item) => activeIds.includes(item.id));
  return (
    <article
      className={`flow-card flex-1 rounded-2xl border bg-white/[0.04] backdrop-blur-md p-5 sm:p-6 ${
        active ? 'border-cyan-400 shadow-[0_0_28px_rgba(34,211,238,0.18)]' : 'border-white/10'
      }`}
    >
      <div className="flex items-center gap-3">
        {icon === 'stage-middle' ? (
          <img
            src="/assets/LOGO_V2.1.png"
            alt=""
            className="logo-orb h-8 w-8 shrink-0 object-contain shadow-[0_0_16px_rgba(34,211,238,0.45)]"
          />
        ) : (
          <NeonIcon name={icon} size="sm" active={active} />
        )}
        <h3 className="text-lg font-bold text-white">{title}</h3>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <Chip icon={item.id} active={activeIds.includes(item.id)}>{item.label}</Chip>
          </li>
        ))}
      </ul>
      {note && <div className="mt-4 space-y-2 text-sm text-slate-400 leading-relaxed">{note}</div>}
    </article>
  );
};

export const ConnectionDemo: React.FC = () => {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState(t.demo.options[0].id);
  const [approved, setApproved] = useState(false);
  const selected = t.demo.options.find((option) => option.id === selectedId) ?? t.demo.options[0];
  const businessActive = selected.business;
  const middleActive = selected.middle;

  const choose = (id: string) => {
    setSelectedId(id);
    setApproved(false);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const ids = t.demo.options.map((option) => option.id);
    const index = ids.indexOf(selected.id);
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowDown' && event.key !== 'ArrowLeft' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
    const next = ids[(index + delta + ids.length) % ids.length];
    choose(next);
    document.getElementById(`demo-${next}`)?.focus();
  };

  const stages = (vertical: boolean) => (
    <>
      <Stage icon="stage-business" title={t.connect.businessTitle} items={t.connect.businessItems} activeIds={businessActive} />
      <Connector active vertical={vertical} />
      <Stage
        icon="stage-middle"
        title={t.connect.middleTitle}
        items={t.connect.middleItems}
        activeIds={middleActive}
        note={
          <>
            <p>{t.connect.apiLine}</p>
            <p>{t.connect.mcpLine}</p>
          </>
        }
      />
      <Connector active vertical={vertical} />
      <Stage
        icon="stage-ai"
        title={t.connect.aiTitle}
        items={t.connect.aiItems}
        activeIds={[]}
        stageActive
        note={<p>{t.connect.aiNote}</p>}
      />
    </>
  );

  return (
    <section id="connect" className="py-16 sm:py-20 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <NeonIcon name="section-connect" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-balance">{t.connect.heading}</h2>
        </div>
        <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">{t.connect.intro}</p>

        <div className="mt-10 hidden md:flex md:items-stretch md:gap-3">{stages(false)}</div>
        <div className="mt-8 flex flex-col md:hidden">{stages(true)}</div>

        <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-3">
            <NeonIcon name="section-demo" size="sm" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{t.demo.heading}</h2>
            <span className="rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-3 py-1 text-xs font-semibold tracking-wide text-white">
              {t.demo.label}
            </span>
          </div>
          <p className="mt-3 max-w-3xl text-base text-slate-300 leading-relaxed">{t.demo.hint}</p>

          <div
            role="radiogroup"
            aria-label={t.demo.choose}
            className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3"
            onKeyDown={onKeyDown}
          >
            {t.demo.options.map((option) => {
              const checked = option.id === selected.id;
              return (
                <button
                  key={option.id}
                  id={`demo-${option.id}`}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  tabIndex={checked ? 0 : -1}
                  onClick={() => choose(option.id)}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm sm:text-base font-medium leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
                    checked
                      ? 'border-cyan-300 bg-cyan-400/10 text-white shadow-[0_0_24px_rgba(34,211,238,0.22)]'
                      : 'border-white/10 bg-white/5 text-slate-200 hover:border-cyan-400/40'
                  }`}
                >
                  <NeonIcon name={option.id} size="sm" active={checked} />
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl bg-black/40 border border-white/10 p-5 sm:p-6" aria-live="polite">
            <p className="text-sm font-semibold text-cyan-300">{t.demo.label}</p>
            <p className="mt-2 text-base text-slate-300 leading-relaxed">{selected.scene}</p>
            <h3 className="mt-5 text-lg font-bold text-white">{t.demo.draftLabel}</h3>
            <p className="mt-2 text-base text-slate-100 leading-relaxed">{selected.draft}</p>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">{t.demo.disclaimer}</p>
            {approved ? (
              <p className="mt-4 rounded-lg bg-cyan-400/10 border border-cyan-300/40 px-4 py-3 text-sm font-medium text-cyan-50" data-testid="demo-approved">
                {t.demo.approved}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => setApproved(true)}
                className="mt-4 rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                {t.demo.approve}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
