import React from 'react';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function CVModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const cvPdfUrl = "/cv.pdf";

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl h-[90vh] bg-[var(--modal-bg)] border border-[var(--border-subtle)] rounded-2xl flex flex-col overflow-hidden shadow-2xl text-[var(--text-app)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 bg-[var(--nav-bg)] border-b border-[var(--border-subtle)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileText className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            <span className="text-xs font-semibold text-[var(--text-app)]">
              {personalInfo.name} — Curriculum Vitae (PDF)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={cvPdfUrl}
              download="Abdur_Rafi_CV.pdf"
              className="btn-primary px-3 py-1.5 rounded-md text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href={cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary p-1.5 rounded-md text-xs transition-colors"
              title="Open in new tab"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={onClose}
              className="btn-secondary p-1.5 rounded-md text-xs transition-colors ml-1"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PDF viewer iframe */}
        <div className="flex-1 bg-zinc-950 p-1">
          <iframe
            src={`${cvPdfUrl}#toolbar=1&navpanes=0`}
            title="Curriculum Vitae Preview"
            className="w-full h-full rounded-b-xl border-0"
          />
        </div>
      </div>
    </div>
  );
}
