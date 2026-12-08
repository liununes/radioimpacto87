import { useState, useEffect } from "react";
import { Radio, Clock, ArrowLeft } from "lucide-react";
import { getProgramas, getLocutores, getProgramaAtual, type Programa, type Locutor } from "@/lib/radioStore";
import PhotoLightbox from "@/components/PhotoLightbox";
import { Link } from "react-router-dom";

const DIAS_COMPLETOS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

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

  const getLocutorFoto = (id: string) => locutores.find(l => l.id === id)?.foto || "";
  const getLocutorNome = (id: string) => locutores.find(l => l.id === id)?.nome || "";

  const images = programas
    .map(p => ({ src: p.foto || getLocutorFoto(p.locutorId), alt: p.nome }))
    .filter(img => img.src);

  const programasDoDia = programas
    .filter(p => p.diasSemana.includes(diaSelecionado))
    .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));

  return (
    <div className="radio-programacao-page min-h-screen w-full max-w-full overflow-x-clip box-border" style={{ backgroundColor: "var(--schedule-page-bg, #f1f2f5)", color: "var(--text-content, hsl(var(--foreground)))" }}><div className="mx-auto box-border w-full max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <div className="flex items-center gap-6 mb-16">
        <Link to="/" className="w-12 h-12 rounded-full border shadow-md flex items-center justify-center transition-all group" style={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", color: "var(--text-title, hsl(var(--foreground)))" }}>
          <ArrowLeft className="w-6 h-6 text-primary group-hover:-translate-x-1 transition-transform" />
        </Link>
        <div>
          <span className="font-black uppercase tracking-[0.5em] text-[10px] mb-2 block" style={{ color: 'var(--schedule-muted-color, #cbd5e1)' }}>HORÁRIOS</span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none" style={{ color: 'var(--schedule-heading-color, #002e5d)' }}>Nossa <span className="underline decoration-yellow-400" style={{ color: 'var(--schedule-time-color, #ffed32)' }}>Programação</span></h1>
        </div>
      </div>

      {programas.length === 0 ? (
        <div className="p-12 sm:p-20 rounded-3xl border text-center shadow-xl" style={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", color: "hsl(var(--card-foreground))" }}>
          <Radio className="w-16 h-16 mx-auto mb-6" style={{ color: "var(--text-muted, hsl(var(--muted-foreground)))" }} />
          <p className="text-xl font-bold uppercase tracking-widest" style={{ color: "var(--text-muted, hsl(var(--muted-foreground)))" }}>Sintonizando a grade...</p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="border-b" style={{ borderColor: "hsl(var(--border))" }}>
            <div className="flex items-center gap-2 overflow-x-auto pb-3 -mb-px" role="tablist" aria-label="Dias da semana">
              {DIAS_COMPLETOS.map((dia, index) => {
                const quantidade = programas.filter(p => p.diasSemana.includes(index)).length;
                const selecionado = diaSelecionado === index;
                return (
                  <button
                    key={dia}
                    type="button"
                    role="tab"
                    aria-selected={selecionado}
                    onClick={() => setDiaSelecionado(index)}
                    className="shrink-0 min-w-[104px] px-5 py-3 rounded-t-xl border-b-4 text-sm font-black uppercase tracking-wide transition-all" style={selecionado ? { backgroundColor: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))", borderColor: "var(--clube-yellow)", boxShadow: "0 4px 12px rgba(0,0,0,.10)" } : { backgroundColor: "hsl(var(--muted))", color: "var(--schedule-muted-color, #cbd5e1)", borderColor: "transparent" }}
                  >
                    <span className="block">{dia}</span>
                    <span className="block text-[10px] mt-1" style={{ opacity: selecionado ? 0.78 : 0.72 }}>
                      {quantidade} {quantidade === 1 ? "programa" : "programas"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black uppercase tracking-tighter" style={{ color: 'var(--schedule-heading-color, #002e5d)' }}>
              {DIAS_COMPLETOS[diaSelecionado]}
            </h2>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--schedule-muted-color, #cbd5e1)" }}>
              {programasDoDia.length} {programasDoDia.length === 1 ? "programa" : "programas"}
            </span>
          </div>

          {programasDoDia.length === 0 ? (
            <div className="rounded-2xl border border-dashed p-12 text-center" style={{ borderColor: "hsl(var(--border))", backgroundColor: "hsl(var(--card))", color: "hsl(var(--card-foreground))" }}>
              <Radio className="w-12 h-12 mx-auto mb-4" style={{ color: "hsl(var(--muted-foreground))" }} />
              <p className="font-bold" style={{ color: "hsl(var(--muted-foreground))" }}>Não há programas cadastrados para {DIAS_COMPLETOS[diaSelecionado]}.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 animate-in fade-in slide-in-from-bottom duration-500">
              {programasDoDia.map(prog => {
                const isAoVivo = atual?.programa.id === prog.id;
                const fotoDoPrograma = Boolean(prog.foto);
                const foto = prog.foto || getLocutorFoto(prog.locutorId);
                const imgIndex = images.findIndex(img => img.src === foto);

                return (
                  <article
                    key={`${diaSelecionado}-${prog.id}`}
                    className={`group overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1 ${isAoVivo ? "border-red-500 shadow-lg shadow-red-500/15" : "shadow-sm"}`} style={{ backgroundColor: "var(--schedule-card-bg, hsl(var(--card)))", color: "hsl(var(--card-foreground))", borderColor: isAoVivo ? undefined : "hsl(var(--border))" }}
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-t-xl" style={{ backgroundColor: "var(--schedule-card-bg, hsl(var(--card)))" }}>
                      {foto ? (
                        <img
                          src={foto}
                          alt={fotoDoPrograma ? `Arte do programa ${prog.nome}` : `Foto do locutor ${getLocutorNome(prog.locutorId)}`}
                          className={`block h-full w-full cursor-zoom-in ${fotoDoPrograma ? "object-contain" : "object-cover"}`}
                          onClick={() => imgIndex >= 0 && setLightboxIndex(imgIndex)}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Radio className="h-10 w-10" style={{ color: "hsl(var(--muted-foreground))" }} />
                        </div>
                      )}
                      {isAoVivo && (
                        <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-red-600 px-3 py-1 text-[10px] font-extrabold tracking-wide text-white shadow">
                          <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                          NO AR AGORA
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 p-4">
                      <h3 className="text-base font-extrabold uppercase leading-snug tracking-tight" style={{ color: "var(--text-title, hsl(var(--foreground)))" }}>
                        {prog.nome}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--schedule-text-color, #f1f5f9)" }}>
                        {getLocutorNome(prog.locutorId)}
                      </p>
                      <div className="flex items-center gap-2 border-t pt-3 text-sm font-bold" style={{ borderColor: "hsl(var(--border))", color: "var(--schedule-time-color, #ffed32)" }}>
                        <Clock className="h-4 w-4 shrink-0" />
                        <span>{prog.horaInicio} - {prog.horaFim}</span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {lightboxIndex !== null && (
        <PhotoLightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
    </div>
  );
};

export default ProgramacaoPage;
