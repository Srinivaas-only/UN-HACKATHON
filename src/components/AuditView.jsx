import React from 'react';
import {
  FileText,
  ScanLine,
  ArrowRightLeft,
  CheckCircle2,
  Clock,
  Eye,
  Languages,
  Bookmark,
} from 'lucide-react';
import AuthorityBadge from './AuthorityBadge';

export default function AuditView() {
  return (
    <div className="p-8 space-y-6 max-w-7xl">
      {/* Page Header */}
      <div>
        <h3 className="text-2xl font-bold text-slate-900">Multilingual Extraction Audit</h3>
        <p className="text-sm text-slate-500 mt-1">
          Side-by-side verification of OCR-extracted text against source documents.
        </p>
      </div>

      {/* Document Info Bar */}
      <div className="bg-white border border-slate-200 rounded-lg px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
            <FileText size={18} className="text-red-600" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">Vietnam Decree 13/2023/NĐ-CP</h4>
            <p className="text-xs text-slate-500">Personal Data Protection — Cross-border Transfer Provisions</p>
          </div>
          <AuthorityBadge tier={2} />
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Languages size={13} />
            Vietnamese → English
          </span>
        </div>
      </div>

      {/* Dual Pane Container */}
      <div className="grid grid-cols-2 gap-0 border border-slate-200 rounded-lg overflow-hidden bg-white" style={{ minHeight: '480px' }}>
        {/* LEFT PANE: Source Document (Scanned PDF Simulation) */}
        <div className="flex flex-col border-r border-slate-200">
          <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ScanLine size={14} className="text-slate-400" />
              <span className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Source Document</span>
              <span className="text-[10px] bg-slate-200 text-slate-600 font-semibold px-1.5 py-0.5 rounded">VI</span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Tesseract OCR · Confidence: 94.2%</span>
          </div>

          <div className="flex-1 p-6 bg-slate-100">
            {/* Simulated Scanned Paper with serif font and shadow */}
            <div className="bg-white shadow-md p-8 font-serif text-sm text-slate-800 leading-relaxed relative">
              {/* PDF page indicator */}
              <div className="absolute top-2 right-3 text-[9px] text-slate-300 font-sans font-mono">
                p.8 of 12
              </div>

              <p className="text-[11px] text-slate-500 font-sans mb-4 uppercase tracking-wider">
                Nghị định 13/2023/NĐ-CP
              </p>

              <p className="font-bold text-base mb-4">
                Điều 25. Chuyển dữ liệu cá nhân của công dân Việt Nam ra nước ngoài
              </p>

              <p className="mb-3 text-slate-700">
                Bên Kiểm soát dữ liệu cá nhân chỉ được chuyển dữ liệu cá nhân của công dân Việt Nam ra nước ngoài khi đáp ứng các điều kiện theo quy định tại Điều 26 của Nghị định này và một trong các điều kiện sau đây:
              </p>

              {/* OCR Bounding Box — yellow overlay simulating extraction */}
              <div className="bg-yellow-200/40 border border-yellow-400 p-3 rounded-sm my-3 relative">
                <div className="absolute -top-2 left-2 bg-yellow-500 text-white text-[8px] font-sans font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                  OCR Extracted
                </div>
                <p>
                  Việc chuyển dữ liệu cá nhân của công dân Việt Nam ra nước ngoài chỉ được thực hiện khi có đầy đủ Hồ sơ đánh giá tác động chuyển dữ liệu cá nhân ra nước ngoài theo quy định tại Điều 27 của Nghị định này và được sự đồng ý bằng văn bản của chủ thể dữ liệu.
                </p>
              </div>

              <p className="mt-3 text-slate-700">
                Bên Kiểm soát dữ liệu cá nhân có trách nhiệm lưu giữ Hồ sơ đánh giá tác động trong suốt thời gian chuyển dữ liệu và trong thời hạn 03 năm kể từ ngày chấm dứt việc chuyển dữ liệu.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT PANE: English Extraction */}
        <div className="flex flex-col">
          <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Languages size={14} className="text-blue-500" />
              <span className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider">Extracted English</span>
              <span className="text-[10px] bg-blue-100 text-blue-700 font-semibold px-1.5 py-0.5 rounded">EN</span>
            </div>
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-200">
              <CheckCircle2 size={10} />
              Verified Extraction
            </span>
          </div>

          <div className="flex-1 p-6 overflow-auto">
            <div className="mb-5">
              <h4 className="text-base font-bold text-slate-900 mb-1">Decree 13/2023</h4>
              <p className="text-xs text-slate-500">Vietnam — Personal Data Protection Decree</p>
            </div>

            <div className="mb-5">
              <h5 className="text-sm font-bold text-slate-800 mb-2">Article 25. Cross-border Transfer of Vietnamese Citizens' Personal Data</h5>
            </div>

            {/* Extracted clause */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-5">
              <div className="flex items-center gap-2 mb-3">
                <ArrowRightLeft size={14} className="text-blue-600" />
                <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">Extracted Clause</span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                Personal Data Controllers may only transfer Vietnamese citizens' personal data abroad upon satisfying the conditions of the <strong>Cross-Border Data Transfer Impact Assessment Dossier</strong> as prescribed in Article 27 of this Decree, and must obtain <strong>written consent</strong> from the data subject.
              </p>
            </div>

            {/* Key Requirements */}
            <div className="space-y-3">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em]">Key Requirements Extracted</p>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-blue-700">1</span>
                </div>
                <p className="text-sm text-slate-700">Written consent from data subject required prior to transfer</p>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-blue-700">2</span>
                </div>
                <p className="text-sm text-slate-700">Cross-border Transfer Impact Assessment Dossier per Article 27</p>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] font-bold text-blue-700">3</span>
                </div>
                <p className="text-sm text-slate-700">Dossier retention: duration of transfer + 3 years after termination</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pinned Citation Footer — UN Blue */}
      <div className="bg-blue-700 text-white rounded-lg px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bookmark size={16} className="text-blue-300" />
          <div>
            <p className="text-[10px] text-blue-200 font-medium uppercase tracking-wider">Pinned Citation</p>
            <p className="text-sm font-mono font-semibold mt-0.5">
              Vietnam Government Gazette · Decree 13/2023/NĐ-CP · Article 25, Paragraph 2 · vbpl.vn
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <AuthorityBadge tier={2} />
          <span className="text-[11px] text-blue-200 flex items-center gap-1.5">
            <Eye size={12} />
            Source: Official PDF — Verified
          </span>
        </div>
      </div>
    </div>
  );
}