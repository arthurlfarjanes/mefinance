import { motion } from "motion/react";
import {
  Award,
  BarChart3,
  Compass,
  Eye,
  MessageCircle,
  Route,
  ShieldCheck,
  Sparkles,
  Gauge,
} from "lucide-react";
import { EASE_OUT, ScrubIn, SplitHeading, handleSpotlight } from "./primitives";

/** Avatar leve (384 px) usado só na landing; o original do app permanece em /teco-avatar.jpg. */
export function TecoPhoto({ className = "", size = 56, eager = false }) {
  return (
    <img
      src="/teco-avatar-384.jpg"
      alt="Teco, a coruja financeira mascote do MeFinance"
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

const CAPABILITIES = [
  {
    Icon: MessageCircle,
    title: "Chat com os seus números",
    text: "Pergunte em linguagem natural. As respostas partem dos cálculos do MeFinance sobre a sua conta, e o Teco mostra quais fontes consultou.",
  },
  {
    Icon: BarChart3,
    title: "Diagnósticos e otimização",
    text: "Pontos de atenção, comparação de gastos por categoria, plano de otimização e projeções, tudo calculado de forma determinística.",
  },
  {
    Icon: Compass,
    title: "Explica cada tela",
    text: "Ícones de ajuda e atalhos contextuais explicam indicadores e levam você ao lugar certo, sem gastar consultas de IA.",
  },
  {
    Icon: Route,
    title: "Tours guiados",
    text: "15 tours passo a passo, inclusive um de primeiros passos que percorre várias telas do app.",
  },
];

const GUARANTEES = [
  {
    Icon: Sparkles,
    title: "IA gratuita",
    text: "Usa provedores gratuitos. Sem plano pago, sem cobrança por excedente.",
  },
  {
    Icon: Eye,
    title: "Somente leitura",
    text: "O Teco consulta seus dados para responder, mas não altera lançamentos nem saldos.",
  },
  {
    Icon: Gauge,
    title: "Limites transparentes",
    text: "Você vê quanto ainda pode consultar hoje. Se a cota gratuita de um provedor acabar, o Teco avisa e, quando possível, oferece o outro.",
  },
  {
    Icon: ShieldCheck,
    title: "Você no controle",
    text: "Detalhes de transações não são compartilhados por padrão e o histórico de conversas pode ser desativado e apagado.",
  },
];

function ChatMock() {
  return (
    <div className="lp-glass-strong rounded-[28px] p-4 sm:p-5">
      <div className="flex items-center gap-3 pb-4 border-b border-slate-900/5 dark:border-white/10">
        <div className="relative">
          <TecoPhoto size={44} className="ring-2 ring-emerald-500/40 dark:ring-lime-spark/40" eager />
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 dark:bg-lime-spark ring-2 ring-white dark:ring-graphite-800" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Teco</p>
          <p className="text-xs text-slate-500 dark:text-graphite-300">Assistente financeiro do MeFinance</p>
        </div>
      </div>

      <div className="pt-4 space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
          className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-emerald-600 dark:bg-lime-spark text-white dark:text-graphite-900 px-4 py-2.5 text-sm font-medium"
        >
          Onde estou gastando mais este mês?
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: 0.5, ease: EASE_OUT }}
          className="max-w-[92%] rounded-2xl rounded-bl-md bg-slate-900/[0.05] dark:bg-white/[0.07] border border-slate-900/5 dark:border-white/10 px-4 py-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
        >
          Sua maior categoria é <strong>Moradia</strong>, com cerca de 38% das despesas do mês. A segunda é{" "}
          <strong>Alimentação</strong>. Quer ver um plano para reduzir os gastos variáveis?
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {["Resumo financeiro", "Gastos por categoria"].map((s) => (
              <span
                key={s}
                className="text-[10px] font-semibold uppercase tracking-wide rounded-full px-2 py-0.5 bg-emerald-600/10 dark:bg-lime-spark/10 text-emerald-800 dark:text-lime-spark"
              >
                Fonte: {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <p className="mt-4 text-[11px] text-slate-400 dark:text-graphite-400">
        Exemplo ilustrativo com dados fictícios. As respostas reais usam os dados da sua conta.
      </p>
    </div>
  );
}

function AcademyStrip() {
  return (
    <div
      onPointerMove={handleSpotlight}
      className="lp-glass lp-spotlight rounded-3xl p-6 md:p-7 grid md:grid-cols-[auto_1fr] gap-5 md:gap-8 items-center"
    >
      <span className="w-14 h-14 rounded-2xl bg-emerald-600/10 dark:bg-lime-spark/10 text-emerald-700 dark:text-lime-spark flex items-center justify-center">
        <Award size={28} aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">Teco Academy: aprenda jogando</h3>
        <p className="mt-1.5 text-sm md:text-base text-slate-600 dark:text-graphite-300 leading-relaxed max-w-2xl">
          Complete os tours, ganhe XP, suba de nível e conquiste badges e certificados por trilha. Quem avança nas
          trilhas ainda libera até <strong>+10 consultas diárias</strong> ao Teco, dentro dos limites gratuitos do
          provedor. As missões práticas contam apenas ações feitas depois da ativação do recurso.
        </p>
        <div className="mt-4 h-2 rounded-full bg-slate-900/10 dark:bg-white/10 overflow-hidden max-w-md" aria-hidden="true">
          <motion.div
            className="h-full rounded-full bg-emerald-600 dark:bg-lime-spark origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 0.6 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE_OUT }}
            style={{ width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}

export function TecoSection() {
  return (
    <section id="teco" aria-labelledby="teco-title" className="relative max-w-7xl mx-auto px-6 py-28 md:py-36">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700 dark:text-lime-spark mb-4">
            Conheça o Teco
          </p>
          <SplitHeading
            id="teco-title"
            inView
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            words={[
              { t: "A" },
              { t: "coruja" },
              { t: "que" },
              { br: true },
              { t: "explica" },
              { t: "suas" },
              { t: "finanças.", accent: true },
            ]}
          />
          <p className="mt-5 text-lg text-slate-600 dark:text-graphite-300 leading-relaxed max-w-xl">
            O Teco é o assistente do MeFinance. Ele responde dúvidas, aponta o que merece atenção e ensina a usar cada
            tela, sempre a partir dos cálculos do próprio sistema.
          </p>

          <ul className="mt-9 grid sm:grid-cols-2 gap-4">
            {CAPABILITIES.map(({ Icon, title, text }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: EASE_OUT }}
                className="rounded-2xl p-4 bg-slate-900/[0.03] dark:bg-white/[0.04] border border-slate-900/5 dark:border-white/10"
              >
                <span className="w-9 h-9 rounded-xl bg-emerald-600/10 dark:bg-lime-spark/10 text-emerald-700 dark:text-lime-spark flex items-center justify-center mb-3">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-graphite-300 leading-relaxed">{text}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <ScrubIn y={50} scale={0.96}>
            <ChatMock />
          </ScrubIn>
        </div>
      </div>

      <div className="mt-14 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GUARANTEES.map(({ Icon, title, text }, i) => (
          <ScrubIn key={title} y={36} scale={0.97} className="h-full">
            <div
              onPointerMove={handleSpotlight}
              className="lp-glass lp-spotlight rounded-2xl p-5 h-full"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <Icon size={20} aria-hidden="true" className="text-emerald-700 dark:text-lime-spark mb-3" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-graphite-300 leading-relaxed">{text}</p>
            </div>
          </ScrubIn>
        ))}
      </div>

      <div className="mt-6">
        <ScrubIn y={36} scale={0.98}>
          <AcademyStrip />
        </ScrubIn>
      </div>
    </section>
  );
}
