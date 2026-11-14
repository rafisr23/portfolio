import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="tone-deep">
      <div className="page">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule py-8 text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}
          </p>
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
