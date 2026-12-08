import { useState, useEffect } from "react";
import { Radio, Clock, ArrowLeft, CalendarDays, Mic2 } from "lucide-react";
import { getProgramas, getLocutores, getProgramaAtual, type Programa, type Locutor } from "@/lib/radioStore";
import PhotoLightbox from "@/components/PhotoLightbox";
import { Link } from "react-router-dom";
import RadioAtmosphere from "@/components/RadioAtmosphere";

const DIAS_COMPLETOS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

const formatarHorario = (horario: string) => horario?.slice(0, 5) || "";

const ProgramacaoPage = () => {
  const [programas, setProgramas] = useState<Programa[]>([]);
  const [locutores, setLocutores] = useState<Locutor[]>([]);
  const [atual, setAtual] = useState<{ programa: Programa; locutor: Locutor } | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [diaSelecionado, setDiaSelecionado] = useState(() => new Date().getDay());

  useEffect(() => {
    const fetchData = async () => {
      const [progs, locs, current] = await Promise.all([
        getProgramas(),
        getLocutores(),
        getProgramaAtual()
      ]);
      setProgramas(progs);
      const diaHoje = new Date().getDay();
      if (!progs.some(p => p.diasSemana.includes(diaHoje))) {
        const primeiroDia = Array.from({ length: 7 }, (_, i) => i).find(d => progs.some(p => p.diasSemana.includes(d)));
        if (primeiroDia !== undefined) setDiaSelecionado(primeiroDia);
      }
      setLocutores(locs);
      setAtual(current);
      setLoading(false);
    };
    fetchData();
  }, []);

  const getLocutor = (id: string) => locutores.find(l => l.id === id);
  const getLocutorFoto = (id: string) => getLocutor(id)?.foto || "";
  const getLocutorNome = (id: string) => getLocutor(id)?.nome || "Equipe Impacto";

  const images = programas
    .map(p => ({ src: p.foto || getLocutorFoto(p.locutorId), alt: p.nome }))
    .filter(img => img.src);

  const programasDoDia = programas
    .filter(p => p.diasSemana.includes(diaSelecionado))
    .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));

  return (
    <main className="radio-programacao-page relative isolate min-h-screen w-full max-w-full overflow-x-clip box-border" style={{ backgroundColor: "var(--schedule-page-bg, #ffffff)", color: "var(--text-content, hsl(var(--foreground)))" }}>
      <RadioAtmosphere />
      <div className="schedule-ambient" aria-hidden="true">
        <span className="schedule-ambient__orb schedule-ambient__orb--one" />
        <span className="schedule-ambient__orb schedule-ambient__orb--two" />
        <span className="schedule-ambient__ring schedule-ambient__ring--one" />
        <span className="schedule-ambient__ring schedule-ambient__ring--two" />
        <span className="schedule-ambient__equalizer"><i /><i /><i /><i /><i /><i /><i /></span>
        <span className="schedule-ambient__spark schedule-ambient__spark--one" />
        <span className="schedule-ambient__spark schedule-ambient__spark--two" />
      </div>
      <div className="relative z-10 mx-auto box-border w-full max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <header className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-4 sm:gap-5">
            <Link to="/" aria-label="Voltar ao início" className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:opacity-75 sm:h-12 sm:w-12" style={{ backgroundColor: "var(--schedule-card-bg, #252b36)", borderColor: "hsl(var(--border))", color: "var(--schedule-title-color, #ffffff)" }}>
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.35em]" style={{ color: "var(--schedule-muted-color, #64748b)" }}>RÁDIO IMPACTO FM</span>
              <h1 className="text-3xl font-black uppercase leading-none tracking-tight sm:text-5xl" style={{ color: "var(--schedule-heading-color, #002e5d)" }}>
                Nossa <span style={{ color: "var(--schedule-time-color, #ffed32)" }}>Programação</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm sm:text-base" style={{ color: "var(--schedule-muted-color, #64748b)" }}>Confira os programas, horários e quem acompanha você todos os dias.</p>
            </div>
          </div>
          {atual && (
            <div className="flex items-center gap-3 rounded-xl border px-4 py-3 sm:max-w-xs" style={{ backgroundColor: "var(--schedule-card-bg, #252b36)", borderColor: "hsl(var(--border))" }}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 text-white"><Radio className="h-5 w-5" /></span>
              <div className="min-w-0">
                <span className="block text-[10px] font-black uppercase tracking-widest text-red-500">No ar agora</span>
                <strong className="block truncate text-sm" style={{ color: "var(--schedule-title-color, #ffffff)" }}>{atual.programa.nome}</strong>
                <span className="block truncate text-xs" style={{ color: "var(--schedule-muted-color, #cbd5e1)" }}>{atual.locutor.nome}</span>
              </div>
            </div>
          )}
        </header>

        {loading ? (
          <div className="rounded-2xl border p-12 text-center" style={{ backgroundColor: "var(--schedule-card-bg, #252b36)", borderColor: "hsl(var(--border))" }}>
            <Radio className="mx-auto mb-4 h-10 w-10 animate-pulse" style={{ color: "var(--schedule-time-color, #ffed32)" }} />
            <p className="text-sm font-bold" style={{ color: "var(--schedule-title-color, #ffffff)" }}>Carregando programação...</p>
          </div>
        ) : (
          <>
            <section aria-label="Programação por dia">
              <div className="mb-6 flex items-center gap-2">
                <CalendarDays className="h-5 w-5" style={{ color: "var(--schedule-time-color, #ffed32)" }} />
                <h2 className="text-sm font-black uppercase tracking-widest" style={{ color: "var(--schedule-heading-color, #002e5d)" }}>Escolha o dia</h2>
              </div>
              <div className="mb-8 flex gap-2 overflow-x-auto pb-3" role="tablist" aria-label="Dias da semana">
                {DIAS_COMPLETOS.map((dia, index) => {
                  const selecionado = diaSelecionado === index;
                  return (
                    <button
                      key={dia}
                      type="button"
                      role="tab"
                      aria-selected={selecionado}
                      onClick={() => setDiaSelecionado(index)}
                      className="shrink-0 rounded-full border px-5 py-3 text-xs font-extrabold uppercase tracking-wide transition-all sm:px-6"
                      style={selecionado
                        ? { backgroundColor: "var(--schedule-tab-selected-bg, #002e5d)", color: "var(--schedule-tab-selected-text, #ffffff)", borderColor: "var(--schedule-tab-border, #64748b)", boxShadow: "0 5px 16px rgba(0,0,0,.12)" }
                        : { backgroundColor: "var(--schedule-tab-bg, #252b36)", color: "var(--schedule-tab-text, #cbd5e1)", borderColor: "var(--schedule-tab-border, #64748b)" }}
                    >
                      {dia}
                    </button>
                  );
                })}
              </div>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: "hsl(var(--border))" }}>
                <div>
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: "var(--schedule-muted-color, #64748b)" }}>GRADE DO DIA</span>
                  <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl" style={{ color: "var(--schedule-heading-color, #002e5d)" }}>{DIAS_COMPLETOS[diaSelecionado]}</h2>
                </div>
                <span className="text-xs font-semibold" style={{ color: "var(--schedule-muted-color, #64748b)" }}>{programasDoDia.length} {programasDoDia.length === 1 ? "programa" : "programas"}</span>
              </div>

              {programasDoDia.length === 0 ? (
                <div className="rounded-2xl border border-dashed p-10 text-center sm:p-14" style={{ backgroundColor: "var(--schedule-card-bg, #252b36)", borderColor: "hsl(var(--border))" }}>
                  <Radio className="mx-auto mb-4 h-10 w-10" style={{ color: "var(--schedule-muted-color, #cbd5e1)" }} />
                  <p className="font-semibold" style={{ color: "var(--schedule-title-color, #ffffff)" }}>Não há programas cadastrados para {DIAS_COMPLETOS[diaSelecionado]}.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {programasDoDia.map(prog => {
                    const isAoVivo = atual?.programa.id === prog.id;
                    const fotoDoPrograma = Boolean(prog.foto);
                    const foto = prog.foto || getLocutorFoto(prog.locutorId);
                    const imgIndex = images.findIndex(img => img.src === foto);
                    return (
                      <article key={`${diaSelecionado}-${prog.id}`} className="group flex min-h-[156px] overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg" style={{ backgroundColor: "var(--schedule-card-bg, #252b36)", borderColor: isAoVivo ? "#dc2626" : "hsl(var(--border))" }}>
                        <div className="relative flex w-28 shrink-0 items-center justify-center overflow-hidden sm:w-40" style={{ backgroundColor: "var(--schedule-page-bg, #ffffff)" }}>
                          {foto ? (
                            <img src={foto} alt={fotoDoPrograma ? `Arte do programa ${prog.nome}` : `Foto de ${getLocutorNome(prog.locutorId)}`} className={`h-full w-full cursor-zoom-in ${fotoDoPrograma ? "object-contain" : "object-cover"}`} onClick={() => imgIndex >= 0 && setLightboxIndex(imgIndex)} />
                          ) : <Radio className="h-9 w-9" style={{ color: "var(--schedule-muted-color, #64748b)" }} />}
                          {isAoVivo && <span className="absolute left-2 top-2 rounded-full bg-red-600 px-2 py-1 text-[9px] font-black uppercase text-white">No ar</span>}
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:p-5">
                          <span className="mb-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest" style={{ color: "var(--schedule-time-color, #ffed32)" }}>
                            <Clock className="h-3.5 w-3.5" /> {formatarHorario(prog.horaInicio)} – {formatarHorario(prog.horaFim)}
                          </span>
                          <h3 className="text-base font-extrabold uppercase leading-snug sm:text-lg" style={{ color: "var(--schedule-title-color, #ffffff)" }}>{prog.nome}</h3>
                          <p className="mt-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--schedule-text-color, #f1f5f9)" }}>{getLocutorNome(prog.locutorId)}</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {locutores.length > 0 && (
              <section className="mt-16 border-t pt-10 sm:mt-20 sm:pt-12" style={{ borderColor: "hsl(var(--border))" }}>
                <div className="mb-7 flex items-center gap-3">
                  <Mic2 className="h-5 w-5" style={{ color: "var(--schedule-time-color, #ffed32)" }} />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: "var(--schedule-muted-color, #64748b)" }}>QUEM FAZ A RÁDIO</span>
                    <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl" style={{ color: "var(--schedule-heading-color, #002e5d)" }}>Nossos locutores</h2>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {locutores.map(locutor => (
                    <article key={locutor.id} className="overflow-hidden rounded-2xl border p-3 sm:p-4" style={{ backgroundColor: "var(--schedule-card-bg, #252b36)", borderColor: "hsl(var(--border))" }}>
                      <div className="mb-3 aspect-square overflow-hidden rounded-xl" style={{ backgroundColor: "var(--schedule-page-bg, #ffffff)" }}>
                        {locutor.foto ? <img src={locutor.foto} alt={locutor.nome} className="h-full w-full object-cover" loading="lazy" /> : <div className="flex h-full items-center justify-center"><Mic2 className="h-10 w-10" style={{ color: "var(--schedule-muted-color, #64748b)" }} /></div>}
                      </div>
                      <h3 className="text-sm font-extrabold uppercase" style={{ color: "var(--schedule-title-color, #ffffff)" }}>{locutor.nome}</h3>
                      {locutor.bio && <p className="mt-1 line-clamp-3 text-xs leading-relaxed" style={{ color: "var(--schedule-muted-color, #cbd5e1)" }}>{locutor.bio}</p>}
                    </article>
                  ))}
                </div>
              </section>
            )}
          </>
        )}

        {lightboxIndex !== null && (
          <PhotoLightbox images={images} currentIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} onNavigate={setLightboxIndex} />
        )}
      </div>
    </main>
  );
};

export default ProgramacaoPage;
