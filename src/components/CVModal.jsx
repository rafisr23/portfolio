import { Download, X } from 'lucide-react';
import Modal from './Modal';

const CV_URL = '/cv.pdf';

export default function CVModal({ onClose }) {
  return (
    <Modal onClose={onClose} labelledBy="cv-title" className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-4 py-3 sm:px-6">
        <h2 id="cv-title" className="font-semibold">
          Curriculum vitae
        </h2>
        <div className="flex items-center gap-2 sm:gap-4">
          <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="link hidden text-sm sm:inline">
            Open in new tab
          </a>
          <a href={CV_URL} download="Abdur_Rafi_Syach_Ridwan_CV.pdf" className="btn btn-primary py-2">
            <Download className="h-4 w-4" strokeWidth={1.75} />
            Download PDF
          </a>
          <button type="button" onClick={onClose} className="icon-btn -mr-2" aria-label="Close CV" data-autofocus>
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <iframe src={`${CV_URL}#toolbar=1&navpanes=0`} title="CV preview (PDF)" className="w-full flex-1 border-0 bg-tint" />
    </Modal>
  );
}
