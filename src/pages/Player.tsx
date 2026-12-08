import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Radio } from "lucide-react";
import { getSiteConfig, getProgramaAtual, type Programa, type Locutor } from "@/lib/radioStore";
import { DEFAULT_THEME, type ThemeConfig } from "@/lib/themeStore";
import { toast } from "sonner";
import RadioAtmosphere from "@/components/RadioAtmosphere";

const PlayerPage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [streamUrl, setStreamUrl] = useState("");
  const [radioName, setRadioName] = useState("Impacto FM");
  const [programaAtual, setProgramaAtual] = useState<{ programa: Programa; locutor: Locutor } | null>(null);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [pageTheme, setPageTheme] = useState<ThemeConfig>(DEFAULT_THEME);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const loadData = async () => {
      const [site, streaming, programa, siteTheme] = await Promise.all([
        getSiteConfig("site"),
        getSiteConfig("streaming"),
        getProgramaAtual(),
        getSiteConfig("theme"),
      ]);
      setRadioName(site?.radioName || "Impacto FM");
      setStreamUrl(streaming?.streamUrl || "");
      setProgramaAtual(programa);
      if (siteTheme) setPageTheme({ ...DEFAULT_THEME, ...siteTheme });
    };

    loadData();
    const interval = window.setInterval(async () => {
      setProgramaAtual(await getProgramaAtual());
    }, 60000);

    const savedVolume = localStorage.getItem("radio-player-volume");
    if (savedVolume !== null) {
      const parsedVolume = Number(savedVolume);
      if (Number.isFinite(parsedVolume)) {
        const normalizedVolume = Math.min(1, Math.max(0, parsedVolume));
        setVolume(normalizedVolume);
        if (audioRef.current) audioRef.current.volume = normalizedVolume;
      }
    }

    return () => window.clearInterval(interval);
  }, []);

  const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number(event.target.value) / 100;
    setVolume(nextVolume);
    setIsMuted(nextVolume === 0);
    if (audioRef.current) audioRef.current.volume = nextVolume;
    localStorage.setItem("radio-player-volume", String(nextVolume));
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMuted) {
      audio.volume = volume || 1;
      setVolume(volume || 1);
      setIsMuted(false);
    } else {
      audio.volume = 0;
      setIsMuted(true);
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      window.dispatchEvent(new CustomEvent("radio-play-state", { detail: { isPlaying: false } }));
      return;
    }

    if (!streamUrl) {
      const streaming = await getSiteConfig("streaming");
      const configuredUrl = streaming?.streamUrl || "";
      setStreamUrl(configuredUrl);
      if (!configuredUrl) {
        toast.error("URL de streaming não configurada.");
        return;
      }
    }

    const url = streamUrl || (await getSiteConfig("streaming"))?.streamUrl;
    if (!url) {
      toast.error("URL de streaming não configurada.");
      return;
    }

    const formattedUrl = !url.includes("/radio/") && !url.includes("/listen/") && !url.endsWith(";") && !url.includes("?")
      ? url + ";"
      : url;

    audio.volume = isMuted ? 0 : volume;
    audio.src = formattedUrl;
    audio.load();

    try {
      await audio.play();
    } catch {
      try {
        audio.src = url;
        audio.load();
        await audio.play();
      } catch (error) {
        console.error("Erro ao iniciar a transmissão:", error);
        toast.error("Não foi possível iniciar a transmissão. Tente novamente.");
        return;
      }
    }

    setIsPlaying(true);
    window.dispatchEvent(new CustomEvent("radio-play-state", { detail: { isPlaying: true } }));
  };

  const programImage = programaAtual?.programa?.foto || programaAtual?.locutor?.foto;

  return (
    <main className="relative isolate min-h-screen flex items-center justify-center px-5 py-10 font-sans" style={{ backgroundColor: pageTheme.playerPageBg || "#06172b", color: pageTheme.playerPageText || "#ffffff" }}>
      <RadioAtmosphere />
      <audio ref={audioRef} preload="none" />
      <section className="relative z-10 w-full max-w-sm flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-8 text-white/55">
          <Radio className="w-4 h-4" />
          <span className="text-xs font-semibold tracking-[0.22em] uppercase">{radioName}</span>
        </div>

        <div className="relative w-60 h-60 sm:w-64 sm:h-64 mb-8">
          <div className={`absolute -inset-2 rounded-full border border-white/10 ${isPlaying ? "animate-pulse" : ""}`} />
          <div className="w-full h-full rounded-full overflow-hidden border border-white/10 shadow-2xl" style={{ backgroundColor: pageTheme.playerPageArtworkBg || "#102b49" }}>
            {programImage ? (
              <img src={programImage} alt={programaAtual?.programa?.nome || "Programação atual"} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center" style={{ color: pageTheme.playerPageMuted || "#9aa9ba" }}>
                <Radio className="w-20 h-20" strokeWidth={1} />
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className={`w-2 h-2 rounded-full ${isPlaying ? "animate-pulse" : "bg-white/35"}`} style={isPlaying ? { backgroundColor: pageTheme.playerPageAccent || "#ef4444" } : undefined} />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: pageTheme.playerPageMuted || "#9aa9ba" }}>
            {programaAtual ? "Programação no ar" : "Transmissão ao vivo"}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
          {programaAtual?.programa?.nome || "Rádio Impacto FM"}
        </h1>
        <p className="mt-2 text-sm" style={{ color: pageTheme.playerPageMuted || "#9aa9ba" }}>
          {programaAtual?.locutor?.nome ? `Com ${programaAtual.locutor.nome}` : "Música e informação"}
        </p>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pausar transmissão" : "Ouvir transmissão"}
          className="mt-9 w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform" style={{ backgroundColor: pageTheme.playerPageButtonBg || "#ffffff", color: pageTheme.playerPageButtonText || "#06172b" }}
        >
          {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current ml-1" />}
        </button>

        <div className="mt-8 w-full max-w-[230px] flex items-center gap-3" style={{ color: pageTheme.playerPageMuted || "#9aa9ba" }}>
          <button type="button" onClick={toggleMute} aria-label={isMuted ? "Ativar som" : "Silenciar"} className="hover:text-white transition-colors">
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min="0"
            max="100"
            value={isMuted ? 0 : volume * 100}
            onChange={handleVolumeChange}
            aria-label="Volume"
            className="flex-1 h-1 cursor-pointer" style={{ accentColor: pageTheme.playerPageText || "#ffffff" }}
          />
        </div>
      </section>
    </main>
  );
};

export default PlayerPage;
