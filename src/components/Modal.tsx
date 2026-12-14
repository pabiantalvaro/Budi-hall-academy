/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, CheckCircle } from 'lucide-react';

// ==========================================
// SECTION: CUSTOM MODAL COMPONENT
// Purpose: Renders action feedbacks, alerts, and registration
// confirmations with animations, matching Figma modal aesthetics.
// ==========================================

interface ModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export default function Modal({ isOpen, title, message, onClose }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      id="custom-modal-backdrop" 
      class="fixed inset-0 bg-slate-900/60 z-50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        id="custom-modal-panel"
        class="bg-white rounded-[24px] max-w-md w-full p-6 md:p-8 shadow-2xl border border-slate-100 flex flex-col gap-6 transform transition-transform duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Row */}
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <CheckCircle className="w-5 h-5 text-brand-darkTeal" />
            <h3 class="font-extrabold text-xl text-slate-900 tracking-tight">{title}</h3>
          </div>
          <button 
            onClick={onClose} 
            class="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-all active:scale-95"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div class="text-slate-600 font-medium text-sm leading-relaxed">
          {message}
        </div>

        {/* Modal Bottom Actions */}
        <div class="flex items-center justify-end pt-2 border-t border-slate-100">
          <button 
            onClick={onClose} 
            class="bg-brand-darkTeal hover:bg-teal-700 text-white font-bold px-6 py-2.5 rounded-full text-xs transition-all active:scale-95 shadow-sm"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
}
