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

  const getLocutorNome = (id: string) => locutores.find(l => l.id === id)?.nome || "—";
  const getLocutorFoto = (id: string) => locutores.find(l => l.id === id)?.foto || "";
  const getLocutorBio = (id: string) => locutores.find(l => l.id === id)?.bio || "";

  const images = programas
    .map(p => ({ src: p.foto || getLocutorFoto(p.locutorId), alt: p.nome }))
    .filter(img => img.src);

  const programasDoDia = programas
    .filter(p => p.diasSemana.includes(diaSelecionado))
    .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio));

  return (
    <div className="radio-programacao-page container mx-auto px-6 py-12">
      <div className="flex items-center gap-6 mb-16">
        <Link to="/" className="w-12 h-12 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center hover:bg-gray-50 transition-all group">
          <ArrowLeft className="w-6 h-6 text-primary group-hover:-translate-x-1 transition-transform" />
        </Link>
        <div>
          <span className="font-black uppercase tracking-[0.5em] text-[10px] mb-2 block" style={{ color: 'var(--text-detail)' }}>HORÁRIOS</span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none" style={{ color: 'var(--text-title)' }}>Nossa <span className="underline decoration-yellow-400" style={{ color: 'var(--text-detail)' }}>Programação</span></h1>
        </div>
      </div>

      {programas.length === 0 ? (
        <div className="bg-white p-20 rounded-[3rem] border border-gray-100 text-center shadow-xl">
          <Radio className="w-16 h-16 text-gray-200 mx-auto mb-6" />
          <p className="text-xl font-bold text-gray-400 uppercase tracking-widest">Sintonizando a grade...</p>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="border-b border-gray-200 dark:border-white/10">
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
                    className={`shrink-0 min-w-[104px] px-5 py-3 rounded-t-xl border-b-4 text-sm font-black uppercase tracking-wide transition-all ${selecionado ? "border-[var(--clube-yellow)] bg-primary text-white shadow-md" : "border-transparent bg-gray-100 dark:bg-white/5 text-gray-500 hover:bg-gray-200 dark:hover:bg-white/10"}`}
                  >
                    <span className="block">{dia}</span>
                    <span className={`block text-[10px] mt-1 ${selecionado ? "text-white/70" : "opacity-60"}`}>
                      {quantidade} {quantidade === 1 ? "programa" : "programas"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-black uppercase tracking-tighter" style={{ color: 'var(--text-title)' }}>
              {DIAS_COMPLETOS[diaSelecionado]}
            </h2>
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {programasDoDia.length} {programasDoDia.length === 1 ? "programa" : "programas"}
            </span>
          </div>

          {programasDoDia.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 dark:border-white/15 p-12 text-center">
              <Radio className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="font-bold text-gray-500">Não há programas cadastrados para {DIAS_COMPLETOS[diaSelecionado]}.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 animate-in fade-in slide-in-from-bottom duration-500">
              {programasDoDia.map(prog => {
                const isAoVivo = atual?.programa.id === prog.id;
                const foto = prog.foto || getLocutorFoto(prog.locutorId);
                const imgIndex = images.findIndex(img => img.src === foto);

                return (
                  <article
                    key={`${diaSelecionado}-${prog.id}`}
                    className={`group overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:-translate-y-1 ${isAoVivo ? "border-accent shadow-lg shadow-accent/15" : "border-border shadow-sm"}`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      {foto ? (
                        <img
                          src={foto}
                          alt={`Foto do programa ${prog.nome}`}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-zoom-in"
                          onClick={() => imgIndex >= 0 && setLightboxIndex(imgIndex)}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Radio className="h-10 w-10 text-muted-foreground/40" />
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
                      <p className="truncate text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        {getLocutorNome(prog.locutorId)}
                      </p>
                      <h3 className="min-h-[2.75rem] text-base font-extrabold uppercase leading-snug tracking-tight" style={{ color: "var(--text-title)" }}>
                        {prog.nome}
                      </h3>
                      <div className="flex items-center gap-2 border-t border-border pt-3 text-sm font-bold" style={{ color: "var(--text-detail)" }}>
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
  );
};

export default ProgramacaoPage;
