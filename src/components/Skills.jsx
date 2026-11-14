import { Code2, Database, Languages, LayoutTemplate, Lightbulb, Server, Wrench } from 'lucide-react';
import Section from './Section';
import TechIcon, { splitLabel } from './TechIcon';
import { skills } from '../data/portfolioData';

const GROUP_ICONS = {
  'Programming languages': Code2,
  Backend: Server,
  Frontend: LayoutTemplate,
  'Databases & caching': Database,
  'DevOps, tools & practices': Wrench,
  'Ways of working': Lightbulb,
  'Spoken languages': Languages,
};

function SkillTile({ item, delay }) {
  const { name, note } = splitLabel(item);

  return (
    <li
      className="glass flex items-center gap-2.5 rounded-xl p-2 pr-2.5 sm:gap-3 sm:p-2.5 sm:pr-3"
      data-reveal="chip"
      style={{ '--delay': `${delay}ms` }}
    >
      <span className="tile-icon grid h-9 w-9 shrink-0 place-items-center rounded-lg text-ink sm:h-10 sm:w-10">
        <TechIcon name={name} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium leading-snug">{name}</span>
        {note && <span className="block text-xs leading-snug text-muted">{note}</span>}
      </span>
    </li>
  );
}

const glows = (
  <>
    <span className="glow left-[-12%] top-[6%] h-[28rem] w-[28rem] bg-accent opacity-25" />
    <span className="glow right-[-10%] top-[42%] h-96 w-96 bg-spark opacity-[0.13]" style={{ animationDelay: '-9s' }} />
    <span className="glow bottom-[-10%] left-[30%] h-80 w-80 bg-accent opacity-20" style={{ animationDelay: '-15s' }} />
  </>
);

export default function Skills() {
  const rows = [
    ...skills.groups,
    { name: 'Ways of working', items: skills.softSkills },
    { name: 'Spoken languages', items: skills.spokenLanguages },
  ];

  return (
    <Section id="skills" title="Skills" tone="deep" decor={glows}>
      <div className="divide-y divide-rule border-y border-rule">
        {rows.map((row) => {
          const Icon = GROUP_ICONS[row.name] ?? Code2;
          return (
            <div key={row.name} className="grid gap-5 py-8 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10">
              <div className="flex items-center gap-3 md:items-start md:pt-3" data-reveal>
                <Icon className="h-5 w-5 shrink-0 text-spark" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="text-lg font-semibold leading-snug">{row.name}</h3>
              </div>
              <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 xl:grid-cols-4">
                {row.items.map((item, index) => (
                  <SkillTile key={item} item={item} delay={index * 45} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
