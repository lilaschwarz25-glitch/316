import { Mail, MessageCircle } from 'lucide-react';
import {
  COMPLAINTS_EMAIL_URL,
  COMPLAINTS_TELEGRAM_URL,
} from '../data/rulesData';

interface LolkaCouncilBlockProps {
  id?: string;
  compact?: boolean;
}

export function LolkaCouncilBlock({ id, compact = false }: LolkaCouncilBlockProps) {
  return (
    <section
      id={id}
      aria-label="Подача жалоб в НАП сервера 316"
      className={`rounded-2xl border border-emerald-500/40 bg-[#1E293B] ${
        compact ? 'p-5 sm:p-7' : 'p-5 sm:p-9'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
            Подача жалоб в НАП сервера 316
          </h2>
          <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-300">
            Для подачи жалоб в НАП сервера 316 перейдите в официальный чат в Telegram или отправьте обращение на почту.
          </p>
        </div>

        <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 w-full lg:w-auto">
          <a
            href={COMPLAINTS_TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 sm:px-5 py-3 text-sm sm:text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/15 hover:bg-emerald-400 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Подать жалобу в Telegram</span>
          </a>
          <a
            href={COMPLAINTS_EMAIL_URL}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-[#0F172A]/80 px-4 sm:px-5 py-3 text-sm sm:text-base font-semibold text-emerald-300 hover:border-emerald-400 hover:text-emerald-200 transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Отправить на почту</span>
          </a>
        </div>
      </div>
    </section>
  );
}
