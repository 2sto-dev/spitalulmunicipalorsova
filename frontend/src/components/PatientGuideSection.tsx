'use client';

import React, { useState } from 'react';
import { FileCheck, Shield, HeartHandshake, Send, Clock, CheckCircle, Loader2 } from 'lucide-react';
import { submitPatientFeedback } from '@/lib/api';
import type { HospitalProfile, PatientInfoItem } from '@/types/hospital';

interface PatientGuideSectionProps {
  profile: HospitalProfile | null;
  admissionDocs: PatientInfoItem[];
  patientRights: PatientInfoItem[];
}

export default function PatientGuideSection({
  profile,
  admissionDocs,
  patientRights,
}: PatientGuideSectionProps) {
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [patientType, setPatientType] = useState('internat');
  const [rating, setRating] = useState('5');
  const [comment, setComment] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      await submitPatientFeedback({
        patient_type: patientType,
        rating: Number(rating),
        comment,
      });
      setFeedbackSent(true);
      setComment('');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Eroare la trimitere.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="pacienti" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-[#139A8C]">
            Ghidul și Drepturile Pacientului
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-serif text-[#0B2545]">
            Informații Utile pentru Pacienți & Aparținători
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600">
            Tot ce trebuie să știți înainte de o internare sau consultație: documente necesare, drepturi legale, program de vizită și formularul de feedback.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Condiții Internare */}
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
            <div className="p-3 w-fit rounded-xl bg-teal-50 text-[#139A8C]">
              <FileCheck className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-bold font-serif text-[#0B2545]">
              Documente Necesare Internare
            </h3>
            <p className="mt-2 text-xs text-slate-600">
              La prezentarea pentru internare continuă sau de zi, vă rugăm să aveți asupra dumneavoastră:
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
              {admissionDocs.map((item) => (
                <li key={item.id} className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#139A8C] mt-1.5 shrink-0" />
                  <span>
                    {item.highlight_prefix && <strong>{item.highlight_prefix} </strong>}
                    {item.content}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Drepturile Pacientului & Program Vizită */}
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
            <div className="p-3 w-fit rounded-xl bg-blue-50 text-[#0B2545]">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-bold font-serif text-[#0B2545]">
              Drepturile Pacientului & Vizite
            </h3>
            <p className="mt-2 text-xs text-slate-600">
              {profile?.patient_rights_intro ||
                'Conform Legii drepturilor pacientului nr. 46/2003, pacienții beneficiază de respect, demnitate și transparență terapeutică.'}
            </p>

            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B2545]">
                <Clock className="h-4 w-4 text-[#139A8C]" />
                <span>Program de Vizită Aparținători:</span>
              </div>
              <div className="mt-2 text-xs text-slate-600 space-y-1">
                <div>
                  <strong>Luni - Vineri:</strong> {profile?.visiting_hours_weekday || '15:00 - 17:00'}
                </div>
                <div>
                  <strong>Sâmbătă - Duminică:</strong> {profile?.visiting_hours_weekend || '13:00 - 17:00'}
                </div>
                {profile?.visiting_hours_note && (
                  <div className="text-[11px] text-slate-400 mt-1 italic">
                    {profile.visiting_hours_note}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-slate-700">
              {patientRights.map((item) => (
                <div key={item.id} className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#139A8C] mt-1.5 shrink-0" />
                  <span>
                    {item.highlight_prefix && <strong>{item.highlight_prefix} </strong>}
                    {item.content}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Formular Sesizări & Satisfacție Pacient */}
          <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
            <div className="p-3 w-fit rounded-xl bg-purple-50 text-purple-700">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-xl font-bold font-serif text-[#0B2545]">
              Chestionar Satisfacție & Sesizări
            </h3>
            <p className="mt-2 text-xs text-slate-600">
              Părerea dumneavoastră contează pentru îmbunătățirea continuă a calității serviciilor medicale oferite la Orșova.
            </p>

            {feedbackSent ? (
              <div className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-center">
                <CheckCircle className="h-8 w-8 text-emerald-600 mx-auto" />
                <h4 className="mt-2 text-sm font-bold text-emerald-900">Vă mulțumim pentru feedback!</h4>
                <p className="mt-1 text-xs text-emerald-700">
                  Mesajul a fost înregistrat în sistem și transmis Consiliului Etic al Spitalului Municipal Orșova.
                </p>
                <button
                  type="button"
                  onClick={() => setFeedbackSent(false)}
                  className="mt-3 text-xs font-semibold text-[#0B2545] underline"
                >
                  Trimite o altă sesizare
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
                {errorMsg && (
                  <div className="rounded-lg bg-red-50 border border-red-200 p-2.5 text-red-700">
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Statutul dumneavoastră:</label>
                  <select
                    value={patientType}
                    onChange={(e) => setPatientType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 p-2 text-xs text-slate-800"
                  >
                    <option value="internat">Pacient spitalizat</option>
                    <option value="ambulatoriu">Pacient în ambulatoriu / consultație</option>
                    <option value="apartinator">Aparținător / Vizitator</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Grad de satisfacție servicii (1-5):</label>
                  <div className="flex gap-2">
                    {['1', '2', '3', '4', '5'].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`flex-1 py-1.5 rounded-md font-bold transition-colors ${
                          rating === star ? 'bg-[#139A8C] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {star} ★
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Sugestii sau sesizări:</label>
                  <textarea
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Scrieți comentariul sau observația dumneavoastră..."
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 p-2 text-xs text-slate-800 placeholder-slate-400"
                    required
                    minLength={5}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#0B2545] hover:bg-[#139A8C] disabled:opacity-60 text-white py-2.5 font-bold transition-colors"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                  <span>{isSubmitting ? 'Se trimite...' : 'Trimite Sesizarea / Chestionarul'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
