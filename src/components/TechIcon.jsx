import {
  siAngular,
  siBootstrap,
  siBun,
  siCss,
  siDocker,
  siExpress,
  siGit,
  siHtml5,
  siJavascript,
  siJenkins,
  siLaravel,
  siLinux,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPm2,
  siPostgresql,
  siPostman,
  siReact,
  siSqlite,
  siTailwindcss,
  siTypescript,
} from 'simple-icons';
import { Brain, Braces, CreditCard, Handshake, MessageCircle, Puzzle, Repeat, Users, Webhook, Zap } from 'lucide-react';

// Brand logos from simple-icons, keyed by the names used in portfolioData.
const BRANDS = {
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  PHP: siPhp,
  'Node.js': siNodedotjs,
  Bun: siBun,
  Express: siExpress,
  'Express.js': siExpress,
  Laravel: siLaravel,
  React: siReact,
  'React.js': siReact,
  'Next.js': siNextdotjs,
  Angular: siAngular,
  'Tailwind CSS': siTailwindcss,
  Bootstrap: siBootstrap,
  HTML: siHtml5,
  CSS: siCss,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  SQLite: siSqlite,
  Linux: siLinux,
  Docker: siDocker,
  Nginx: siNginx,
  PM2: siPm2,
  Jenkins: siJenkins,
  Git: siGit,
  Postman: siPostman,
};

// Concepts rather than products get a line icon.
const GLYPHS = {
  SQL: Braces,
  'RESTful APIs': Webhook,
  'Payment gateways': CreditCard,
  'Agile/Scrum': Repeat,
  'Leadership & Team Coordination': Users,
  'Analytical & Critical Thinking': Brain,
  'Fast Adaptability & Growth Mindset': Zap,
  'Effective Communication': MessageCircle,
  'Problem Solving': Puzzle,
  'Cross-functional Collaboration': Handshake,
};

// No simple-icons logo exists for these, so show a monogram instead of borrowing another brand's mark.
const MONOGRAMS = { Elysia: 'E', Valkey: 'V', Indonesian: 'ID', English: 'EN' };

// "Valkey (Redis-compatible)" -> { name: "Valkey", note: "Redis-compatible" }
export function splitLabel(item) {
  const match = item.match(/^(.*?)\s*\((.*)\)$/);
  return match ? { name: match[1], note: match[2] } : { name: item, note: null };
}

export default function TechIcon({ name, className = 'h-5 w-5' }) {
  const brand = BRANDS[name];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d={brand.path} />
      </svg>
    );
  }

  const Glyph = GLYPHS[name];
  if (Glyph) return <Glyph className={className} strokeWidth={1.75} aria-hidden="true" />;

  return (
    <span className="text-[0.72rem] font-bold leading-none tracking-tight" aria-hidden="true">
      {MONOGRAMS[name] ?? name.slice(0, 2)}
    </span>
  );
}
