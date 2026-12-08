import { useState, useEffect } from "react";
import { Save, Upload, Palette, Image as ImageIcon, Layout, Type, Smartphone, Globe, Radio, ExternalLink, MapPin, CheckCircle2, Settings, Eye, Heart, Gift, Trash2, Plus, Info, ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getThemeConfig, applyTheme, DEFAULT_THEME, type ThemeConfig, type Sponsor, type Promo } from "@/lib/themeStore";
import { getSiteConfig, saveSiteConfig } from "@/lib/radioStore";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { useSearchParams } from "react-router-dom";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};

const AdminAparencia = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get("tab") || "visual";
  const [theme, setTheme] = useState<ThemeConfig>(getThemeConfig());
  const [logo, setLogo] = useState("");
  const [favicon, setFavicon] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(initialTab);
  const { user, hasPermission } = useAuth();
  const isSuperAdmin = hasPermission("*");

  useEffect(() => {
    const fetchData = async () => {
      const savedTheme = await getSiteConfig("theme");
      const radioConfig = await getSiteConfig("streaming");

      if (savedTheme) {
        setTheme(prev => ({ 
          ...prev, 
          ...savedTheme,
          labels: { ...prev.labels, ...(savedTheme.labels || {}) }
        }));
      }

      if (radioConfig) {
        setLogo(radioConfig.logo || "");
        setFavicon(radioConfig.favicon || "");
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const tabFromUrl = searchParams.get("tab");
    if (tabFromUrl && tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams]);

  const onTabChange = (value: string) => {
    setActiveTab(value);
    setSearchParams({ tab: value });
  };

  const updateField = (field: keyof ThemeConfig, value: any) => {
    setTheme(prev => ({ ...prev, [field]: value }));
  };

  const updateLabel = (key: keyof ThemeConfig['labels'], value: string) => {
    setTheme(prev => ({
      ...prev,
      labels: { ...prev.labels, [key]: value }
    }));
  };

  const updateMenuItem = (index: number, field: "label" | "href", value: string) => {
    const normalized = value.trim().toLocaleLowerCase("pt-BR");
    const duplicate = (theme.navMenus || []).some((item, i) =>
      i !== index && item[field].trim().toLocaleLowerCase("pt-BR") === normalized
    );
    if (normalized && duplicate) {
      toast.error(field === "label" ? "Já existe um item com esse nome." : "Esse destino já está cadastrado no menu.");
      return;
    }
    const menus = [...(theme.navMenus || [])];
    menus[index] = { ...menus[index], [field]: value };
    updateField("navMenus", menus);
  };

  const moveMenuItem = (index: number, direction: -1 | 1) => {
    const menus = [...(theme.navMenus || [])];
    const target = index + direction;
    if (target < 0 || target >= menus.length) return;
    [menus[index], menus[target]] = [menus[target], menus[index]];
    updateField("navMenus", menus);
  };

  const handleSave = async () => {
    setLoading(true);
    const themeToSave = { ...theme };
    
    const [themeRes] = await Promise.all([
      saveSiteConfig("theme", themeToSave),
      getSiteConfig("streaming").then(config => 
        saveSiteConfig("streaming", { ...(config || {}), logo, favicon, radioFreq: theme.radioFreq })
      )
    ]);
    
    if (!themeRes.error) {
      applyTheme(themeToSave);
      toast.success("Design e Configurações atualizados com sucesso!");
    } else {
      toast.error("Erro ao salvar configurações.");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-10 pb-40 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-primary/10 text-primary rounded-lg text-xs font-semibold mb-2">
            <CheckCircle2 className="w-4 h-4" /> Sistema de Design Ativo
          </div>
          <h2 className="text-2xl font-bold tracking-tight">
            Controle Geral do Site
          </h2>
          <p className="text-sm font-medium text-muted-foreground mt-1">Personalize os dados da rádio, cores e textos.</p>
        </div>
        <Button onClick={handleSave} className="rounded-lg font-semibold text-sm h-11 px-8 bg-primary text-primary-foreground shadow-sm w-full sm:w-auto" disabled={loading}>
          <Save className="w-4 h-4 mr-2" /> {loading ? "Processando..." : "Publicar Mudanças"}
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={onTabChange} className="space-y-8">
        <div className="rounded-2xl p-4 sm:p-5 space-y-3" style={{ background: `linear-gradient(135deg, ${theme.adminSettingsBg || "#f1f5f9"}, ${theme.adminSettingsBgEnd || "#e2e8f0"})` }}>
          <div>
            <h3 className="text-sm font-bold" style={{ color: theme.adminSettingsTitleColor || "#002e5d" }}>Áreas de personalização</h3>
            <p className="text-xs mt-1" style={{ color: theme.adminSettingsDescriptionColor || "#64748b" }}>Selecione uma área para configurar o site.</p>
          </div>
          <TabsList className="h-auto w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 bg-transparent p-0">
            {(isSuperAdmin || hasPermission('aparencia_visual')) && <TabsTrigger value="visual" className="h-auto min-h-[88px] justify-start whitespace-normal rounded-xl border p-4 text-left shadow-sm transition-all data-[state=active]:shadow-md data-[state=active]:ring-2 data-[state=active]:ring-offset-1" style={{ background: activeTab === "visual" ? (theme.adminSettingsActiveBg || "#002e5d") : (theme.adminSettingsCardBg || "#ffffff"), color: activeTab === "visual" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsTitleColor || "#002e5d"), borderColor: theme.adminSettingsCardBorder || "#dbe3ee" }}><span className="flex items-start gap-3"><Palette className="w-5 h-5 shrink-0 mt-0.5" style={{ color: activeTab === "visual" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsIconColor || "#d6a900") }} /><span className="flex flex-col gap-1"><span className="font-bold text-sm">Identidade Visual</span><span className="text-xs font-normal opacity-75">Logotipo, marca e elementos de identidade</span></span></span></TabsTrigger>}
            {(isSuperAdmin || hasPermission('aparencia_textos')) && <TabsTrigger value="textos" className="h-auto min-h-[88px] justify-start whitespace-normal rounded-xl border p-4 text-left shadow-sm transition-all data-[state=active]:shadow-md data-[state=active]:ring-2 data-[state=active]:ring-offset-1" style={{ background: activeTab === "textos" ? (theme.adminSettingsActiveBg || "#002e5d") : (theme.adminSettingsCardBg || "#ffffff"), color: activeTab === "textos" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsTitleColor || "#002e5d"), borderColor: theme.adminSettingsCardBorder || "#dbe3ee" }}><span className="flex items-start gap-3"><Type className="w-5 h-5 shrink-0 mt-0.5" style={{ color: activeTab === "textos" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsIconColor || "#d6a900") }} /><span className="flex flex-col gap-1"><span className="font-bold text-sm">Textos e Cores</span><span className="text-xs font-normal opacity-75">Tipografia e cores dos conteúdos</span></span></span></TabsTrigger>}
            {(isSuperAdmin || hasPermission('aparencia_menus')) && <TabsTrigger value="menus" className="h-auto min-h-[88px] justify-start whitespace-normal rounded-xl border p-4 text-left shadow-sm transition-all data-[state=active]:shadow-md data-[state=active]:ring-2 data-[state=active]:ring-offset-1" style={{ background: activeTab === "menus" ? (theme.adminSettingsActiveBg || "#002e5d") : (theme.adminSettingsCardBg || "#ffffff"), color: activeTab === "menus" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsTitleColor || "#002e5d"), borderColor: theme.adminSettingsCardBorder || "#dbe3ee" }}><span className="flex items-start gap-3"><ExternalLink className="w-5 h-5 shrink-0 mt-0.5" style={{ color: activeTab === "menus" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsIconColor || "#d6a900") }} /><span className="flex flex-col gap-1"><span className="font-bold text-sm">Menu do Site</span><span className="text-xs font-normal opacity-75">Links e navegação principal</span></span></span></TabsTrigger>}
            {(isSuperAdmin || hasPermission('aparencia_layout')) && <TabsTrigger value="layout" className="h-auto min-h-[88px] justify-start whitespace-normal rounded-xl border p-4 text-left shadow-sm transition-all data-[state=active]:shadow-md data-[state=active]:ring-2 data-[state=active]:ring-offset-1" style={{ background: activeTab === "layout" ? (theme.adminSettingsActiveBg || "#002e5d") : (theme.adminSettingsCardBg || "#ffffff"), color: activeTab === "layout" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsTitleColor || "#002e5d"), borderColor: theme.adminSettingsCardBorder || "#dbe3ee" }}><span className="flex items-start gap-3"><Layout className="w-5 h-5 shrink-0 mt-0.5" style={{ color: activeTab === "layout" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsIconColor || "#d6a900") }} /><span className="flex flex-col gap-1"><span className="font-bold text-sm">Design do Site</span><span className="text-xs font-normal opacity-75">Fundos, cartões e elementos visuais</span></span></span></TabsTrigger>}
            {(isSuperAdmin || hasPermission('visibilidade')) && <TabsTrigger value="visibilidade" className="h-auto min-h-[88px] justify-start whitespace-normal rounded-xl border p-4 text-left shadow-sm transition-all data-[state=active]:shadow-md data-[state=active]:ring-2 data-[state=active]:ring-offset-1" style={{ background: activeTab === "visibilidade" ? (theme.adminSettingsActiveBg || "#002e5d") : (theme.adminSettingsCardBg || "#ffffff"), color: activeTab === "visibilidade" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsTitleColor || "#002e5d"), borderColor: theme.adminSettingsCardBorder || "#dbe3ee" }}><span className="flex items-start gap-3"><Eye className="w-5 h-5 shrink-0 mt-0.5" style={{ color: activeTab === "visibilidade" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsIconColor || "#d6a900") }} /><span className="flex flex-col gap-1"><span className="font-bold text-sm">Visibilidade</span><span className="text-xs font-normal opacity-75">Controle do que aparece no site</span></span></span></TabsTrigger>}
            {isSuperAdmin && <TabsTrigger value="whitelabel" className="h-auto min-h-[88px] justify-start whitespace-normal rounded-xl border p-4 text-left shadow-sm transition-all data-[state=active]:shadow-md data-[state=active]:ring-2 data-[state=active]:ring-offset-1" style={{ background: activeTab === "whitelabel" ? (theme.adminSettingsActiveBg || "#002e5d") : (theme.adminSettingsCardBg || "#ffffff"), color: activeTab === "whitelabel" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsTitleColor || "#002e5d"), borderColor: theme.adminSettingsCardBorder || "#dbe3ee" }}><span className="flex items-start gap-3"><Settings className="w-5 h-5 shrink-0 mt-0.5" style={{ color: activeTab === "whitelabel" ? (theme.adminSettingsActiveText || "#ffffff") : (theme.adminSettingsIconColor || "#d6a900") }} /><span className="flex flex-col gap-1"><span className="font-bold text-sm">White Label</span><span className="text-xs font-normal opacity-75">Personalização avançada da marca</span></span></span></TabsTrigger>}
          </TabsList>
        </div>

        {/* --- IDENTIDADE VISUAL TAB --- */}
        <TabsContent value="visual" className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* SEÇÃO: ARQUIVOS DE LOGO */}
              <Card className="rounded-none border-none shadow-xl overflow-hidden bg-white text-slate-900 border border-gray-100">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-black uppercase text-primary tracking-tight">Arquivos de Identidade</CardTitle>
                  <CardDescription className="text-xs font-medium text-slate-700">Upload de logotipo e favicon</CardDescription>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                  <div className="flex flex-col gap-8">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest opacity-50 block">Início do Círculo Logo</Label>
                        <input type="color" value={theme.logoCircleColor1 || "#ffed32"} onChange={e => updateField("logoCircleColor1", e.target.value)} className="w-full h-12 rounded-none cursor-pointer border-4 border-gray-50 shadow-inner" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest opacity-50 block">Fim do Círculo Logo (Topo)</Label>
                        <input type="color" value={theme.logoCircleColor2 || "#ff8c00"} onChange={e => updateField("logoCircleColor2", e.target.value)} className="w-full h-12 rounded-none cursor-pointer border-4 border-gray-50 shadow-inner" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest opacity-50 block">Cor Logo Abaixo (1)</Label>
                        <input type="color" value={theme.footerLogoColor1 || "#ffffff"} onChange={e => updateField("footerLogoColor1", e.target.value)} className="w-full h-12 rounded-none cursor-pointer border-4 border-gray-50 shadow-inner" />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest opacity-50 block">Cor Logo Abaixo (2)</Label>
                        <input type="color" value={theme.footerLogoColor2 || "#f3f4f6"} onChange={e => updateField("footerLogoColor2", e.target.value)} className="w-full h-12 rounded-none cursor-pointer border-4 border-gray-50 shadow-inner" />
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-widest opacity-50 block">Logotipo do Site</Label>
                      <div className="relative group">
                        <div className="h-48 bg-gray-50 rounded-none flex items-center justify-center p-6 border-2 border-dashed border-gray-100 group-hover:border-primary/20 transition-all overflow-hidden">
                          {logo ? <img src={logo} alt="Logo" className="max-h-full object-contain" /> : <ImageIcon className="w-8 h-8 text-gray-200" />}
                        </div>
                        <label className="absolute inset-0 cursor-pointer flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                           <Upload className="text-white w-6 h-6" />
                           <input type="file" accept="image/*" className="hidden" onChange={async e => { const f = e.target.files?.[0]; if (f) setLogo(await fileToBase64(f)); }} />
                        </label>
                      </div>
                      <p className="text-[9px] text-gray-400 font-bold text-center">Recomendado: 500×500px · PNG Transparente</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* OUTRAS CORES VISUAIS */}
              <div className="space-y-8">
                 <Card className="rounded-xl border border-border shadow-sm overflow-hidden bg-card text-card-foreground">
                    <CardHeader className="p-6 border-b border-border/50">
                      <CardTitle className="text-base font-bold text-foreground">Barra superior do site</CardTitle>
                      <CardDescription>Altere o degradê, os textos e os destaques do menu principal.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <Label className="text-xs font-semibold">Cor inicial do fundo</Label>
                          <input aria-label="Cor inicial do fundo da barra superior" type="color" value={theme.headerGradStart || "#002e5d"} onChange={e => updateField("headerGradStart", e.target.value)} className="w-full h-12 rounded-lg cursor-pointer border p-1" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-semibold">Cor final do fundo</Label>
                          <input aria-label="Cor final do fundo da barra superior" type="color" value={theme.headerGradEnd || "#001a35"} onChange={e => updateField("headerGradEnd", e.target.value)} className="w-full h-12 rounded-lg cursor-pointer border p-1" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-semibold">Texto dos menus</Label>
                          <input aria-label="Cor do texto dos menus" type="color" value={theme.navItemColor || "#ffffff"} onChange={e => updateField("navItemColor", e.target.value)} className="w-full h-12 rounded-lg cursor-pointer border p-1" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-semibold">Texto ao passar o mouse</Label>
                          <input aria-label="Cor do texto ao passar o mouse" type="color" value={theme.navItemHoverColor || "#ffed32"} onChange={e => updateField("navItemHoverColor", e.target.value)} className="w-full h-12 rounded-lg cursor-pointer border p-1" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-semibold">Texto do menu selecionado</Label>
                          <input aria-label="Cor do texto do menu selecionado" type="color" value={theme.navItemActiveTextColor || "#002e5d"} onChange={e => updateField("navItemActiveTextColor", e.target.value)} className="w-full h-12 rounded-lg cursor-pointer border p-1" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-semibold">Destaque e linha do menu</Label>
                          <input aria-label="Cor de destaque do menu" type="color" value={theme.navItemActiveColor || "#ffed32"} onChange={e => updateField("navItemActiveColor", e.target.value)} className="w-full h-12 rounded-lg cursor-pointer border p-1" />
                        </div>
                      </div>
                      <div className="rounded-xl overflow-hidden shadow-md">
                        <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-4" style={{ background: `linear-gradient(to right, ${theme.headerGradStart || "#002e5d"}, ${theme.headerGradEnd || "#001a35"})` }}>
                          <span className="font-black text-white">PRÉVIA DA BARRA</span>
                          <div className="flex gap-4 text-xs font-bold">
                            <span style={{ color: theme.navItemColor || "#ffffff" }}>INÍCIO</span>
                            <span style={{ color: theme.navItemHoverColor || "#ffed32" }}>SOBRE</span>
                            <span style={{ color: theme.navItemActiveTextColor || "#002e5d", backgroundColor: theme.navItemActiveColor || "#ffed32" }} className="px-2 py-1 rounded">CONTATO</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                 </Card>
                 <Card className="rounded-xl border border-border shadow-sm overflow-hidden bg-card text-card-foreground">
                    <CardHeader className="p-6 border-b border-border/50">
                      <CardTitle className="text-base font-bold text-foreground">Botão Play (Ao Vivo)</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Fundo</Label>
                          <input type="color" value={theme.playerLiveBg} onChange={e => updateField("playerLiveBg", e.target.value)} className="w-full h-12 rounded-none cursor-pointer border-4 border-gray-50" />
                        </div>
                        <div className="space-y-3">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Ícone</Label>
                          <input type="color" value={theme.playerLiveText} onChange={e => updateField("playerLiveText", e.target.value)} className="w-full h-12 rounded-none cursor-pointer border-4 border-gray-50" />
                        </div>
                      </div>
                      <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                         <Label className="text-[10px] font-black uppercase">Exibir Borda?</Label>
                         <Switch checked={theme.showPlayerLiveBorder} onCheckedChange={v => updateField("showPlayerLiveBorder", v)} />
                      </div>
                    </CardContent>
                 </Card>

                 <Card className="rounded-xl border border-border shadow-sm overflow-hidden bg-card text-card-foreground">
                    <CardHeader className="p-6 border-b border-border/50">
                      <CardTitle className="text-base font-bold text-foreground">Navegação (Tabs)</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 grid grid-cols-2 gap-6">
                       <div className="space-y-3">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Texto Base</Label>
                          <input type="color" value={theme.navItemColor} onChange={e => updateField("navItemColor", e.target.value)} className="w-full h-10 rounded-none cursor-pointer border-2" />
                       </div>
                       <div className="space-y-3">
                          <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Texto Ativo</Label>
                          <input type="color" value={theme.navItemActiveTextColor} onChange={e => updateField("navItemActiveTextColor", e.target.value)} className="w-full h-10 rounded-none cursor-pointer border-2" />
                       </div>
                    </CardContent>
                 </Card>
              </div>
           </div>
        </TabsContent>

        {/* --- TEXTO & CORES TAB --- */}
        <TabsContent value="textos" className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground overflow-hidden">
              <CardHeader className="p-6 border-b border-border/50">
                <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                  <Palette className="w-5 h-5 text-primary" /> Cores de Texto & Descrição
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Títulos Gerais</Label>
                    <div className="flex items-center gap-4">
                      <input type="color" value={theme.textTitle} onChange={e => updateField("textTitle", e.target.value)} className="w-16 h-16 rounded-none cursor-pointer border-4 border-gray-50 shadow-inner" />
                      <div>
                        <p className="text-xs font-bold text-slate-700">Títulos de Seções</p>
                        <p className="text-[10px] text-gray-400 italic">Body: Index, Sobre, Notícias</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Conteúdo e Mensagens</Label>
                    <div className="flex items-center gap-4">
                      <input type="color" value={theme.textContent} onChange={e => updateField("textContent", e.target.value)} className="w-16 h-16 rounded-none cursor-pointer border-4 border-gray-50 shadow-inner" />
                      <div>
                        <p className="text-xs font-bold text-slate-700">Notícias e Descrição</p>
                        <p className="text-[10px] text-gray-400 italic">Parágrafos e resumos</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Rótulos e Detalhes</Label>
                    <div className="flex items-center gap-4">
                      <input type="color" value={theme.textDetail} onChange={e => updateField("textDetail", e.target.value)} className="w-16 h-16 rounded-none cursor-pointer border-4 border-gray-50 shadow-inner" />
                      <div>
                        <p className="text-xs font-bold text-slate-700">Pequenos Textos</p>
                        <p className="text-[10px] text-gray-400 italic">Destaques: 'PARCEIROS', 'TOP 3', etc.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 bg-gray-50 p-6 rounded-none border border-gray-100">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400 font-black flex items-center gap-2">
                       <Info className="w-4 h-4" /> Sobre a Rádio (Conteúdo Home/Footer)
                    </Label>
                    <textarea 
                      value={theme.labels.footerAbout} 
                      onChange={e => updateLabel("footerAbout", e.target.value)} 
                      placeholder="Conte um pouco sobre a história da sua rádio..."
                      className="w-full h-48 rounded-none border-gray-100 bg-white p-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    />
                  </div>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider text-center italic">Este texto alimenta a biografia da rádio em todo o site.</p>
                </div>
              </CardContent>
            </Card>

            {/* SEÇÃO DE LABELS DINÂMICOS */}
            <Card className="rounded-xl border border-border shadow-sm overflow-hidden bg-card text-card-foreground">
               <CardContent className="p-8">
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-8">
                       <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-50 text-yellow-600 rounded-none text-[9px] font-black uppercase tracking-widest">Interface Geral</div>
                       <div className="grid grid-cols-1 gap-4">
                          <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Input Busca</Label> <Input value={theme.labels.searchPlaceholder} onChange={e => updateLabel("searchPlaceholder", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                          <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Botão Carregar +</Label> <Input value={theme.labels.btnMore} onChange={e => updateLabel("btnMore", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                          <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Label No Ar</Label> <Input value={theme.labels.labelOnAir} onChange={e => updateLabel("labelOnAir", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                          <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Direitos Reservados</Label> <Input value={theme.labels.footerRights} onChange={e => updateLabel("footerRights", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                       </div>
                    </div>
                    <div className="space-y-8">
                       <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-600 rounded-none text-[9px] font-black uppercase tracking-widest">Títulos de Seções</div>
                       <div className="grid grid-cols-1 gap-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Notícias 1</Label> <Input value={theme.labels.newsTitle} onChange={e => updateLabel("newsTitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                            <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Notícias 2</Label> <Input value={theme.labels.newsSubtitle} onChange={e => updateLabel("newsSubtitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Top 1</Label> <Input value={theme.labels.topSongsTitle} onChange={e => updateLabel("topSongsTitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Top 2</Label> <Input value={theme.labels.topSongsSubtitle} onChange={e => updateLabel("topSongsSubtitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Patrocinadores 1</Label> <Input value={theme.labels.sponsorsTitle} onChange={e => updateLabel("sponsorsTitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Patrocinadores 2</Label> <Input value={theme.labels.sponsorsSubtitle} onChange={e => updateLabel("sponsorsSubtitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Entretenimento 1</Label> <Input value={theme.labels.entertainmentTitle} onChange={e => updateLabel("entertainmentTitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Entretenimento 2</Label> <Input value={theme.labels.entertainmentSubtitle} onChange={e => updateLabel("entertainmentSubtitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Promoções 1</Label> <Input value={theme.labels.promosTitle} onChange={e => updateLabel("promosTitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Promoções 2</Label> <Input value={theme.labels.promosSubtitle} onChange={e => updateLabel("promosSubtitle", e.target.value)} className="rounded-none border-gray-100 h-12" /> </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Galeria · título</Label> <Input value={theme.labels.galleryTitle} onChange={e => updateLabel("galleryTitle", e.target.value)} className="rounded-lg border-border h-11" /> </div>
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Galeria · subtítulo</Label> <Input value={theme.labels.gallerySubtitle} onChange={e => updateLabel("gallerySubtitle", e.target.value)} className="rounded-lg border-border h-11" /> </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Sobre · título</Label> <Input value={theme.labels.aboutTitle} onChange={e => updateLabel("aboutTitle", e.target.value)} className="rounded-lg border-border h-11" /> </div>
                             <div className="space-y-1.5"> <Label className="text-[10px] font-bold text-slate-700 uppercase">Sobre · subtítulo</Label> <Input value={theme.labels.aboutSubtitle} onChange={e => updateLabel("aboutSubtitle", e.target.value)} className="rounded-lg border-border h-11" /> </div>
                          </div>
                       </div>
                    </div>
                 </div>
               </CardContent>
            </Card>
        </TabsContent>

        {/* --- MENU DO SITE TAB --- */}
        <TabsContent value="menus" className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
          <Card className="rounded-xl border border-border shadow-sm overflow-hidden bg-card text-card-foreground">
            <CardHeader className="p-6 border-b border-border/50">
              <CardTitle className="text-base font-bold text-foreground">Links de Navegação</CardTitle>
              <CardDescription className="text-sm">Personalize o menu principal superior</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-4 space-y-6">
              <div className="space-y-3">
                {(theme.navMenus || []).map((menu, idx) => (
                  <div key={`${idx}-${menu.href}`} className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-background p-4 shadow-sm md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_auto] md:items-end">
                    <div className="flex items-center gap-2 md:pb-1">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">{idx + 1}</span>
                      <div className="flex flex-col gap-1">
                        <Button type="button" size="icon" variant="ghost" disabled={idx === 0} onClick={() => moveMenuItem(idx, -1)} className="h-7 w-7" aria-label="Mover item para cima"><ArrowUp className="h-3.5 w-3.5" /></Button>
                        <Button type="button" size="icon" variant="ghost" disabled={idx === (theme.navMenus || []).length - 1} onClick={() => moveMenuItem(idx, 1)} className="h-7 w-7" aria-label="Mover item para baixo"><ArrowDown className="h-3.5 w-3.5" /></Button>
                      </div>
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <Label className="text-xs font-semibold text-foreground">Nome exibido</Label>
                      <Input value={menu.label} onChange={e => updateMenuItem(idx, "label", e.target.value)} className="h-10 rounded-lg" placeholder="Ex.: Notícias" />
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <Label className="text-xs font-semibold text-foreground">Destino do link</Label>
                      <Input value={menu.href} onChange={e => updateMenuItem(idx, "href", e.target.value)} className="h-10 rounded-lg font-mono text-sm" placeholder="Ex.: #noticias ou /programacao" />
                    </div>
                    <Button type="button" variant="ghost" onClick={() => updateField("navMenus", (theme.navMenus || []).filter((_, i) => i !== idx))} className="h-10 w-full rounded-lg text-destructive hover:bg-destructive/10 hover:text-destructive md:w-10" aria-label={`Remover ${menu.label}`}>
                      <Trash2 className="h-4 w-4" /><span className="md:hidden">Remover item</span>
                    </Button>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-muted-foreground">Evite repetir nomes ou destinos. Use as setas para definir a ordem em que os links aparecem no site.</p>
                <Button type="button" variant="outline" onClick={() => {
                  const menus = theme.navMenus || [];
                  let suffix = menus.length + 1;
                  let label = "Novo Link";
                  while (menus.some(item => item.label.trim().toLocaleLowerCase("pt-BR") === label.toLocaleLowerCase("pt-BR"))) label = `Novo Link ${suffix++}`;
                  updateField("navMenus", [...menus, { label, href: `#novo-link-${suffix}` }]);
                }} className="h-10 rounded-lg gap-2">
                  <Plus className="h-4 w-4" /> Adicionar item
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- DESIGN DO SITE TAB --- */}
        <TabsContent value="layout" className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
           <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground">
             <CardHeader className="p-6 border-b border-border/50">
               <CardTitle className="text-base font-bold text-foreground">Elementos animados do site público</CardTitle>
               <CardDescription className="text-sm">Controle os elementos radiofônicos que aparecem nas páginas públicas: início, programação e player. Essas configurações não alteram o painel administrativo.</CardDescription>
             </CardHeader>
             <CardContent className="p-6 space-y-6">
               <div className="flex items-center justify-between gap-4 rounded-lg border border-border p-4">
                 <div>
                   <Label className="text-sm font-semibold">Ativar elementos animados</Label>
                   <p className="mt-1 text-xs text-muted-foreground">Exibe discos, ondas de transmissão, equalizadores e notas musicais.</p>
                 </div>
                 <Switch checked={theme.radioAtmosphereEnabled !== false} onCheckedChange={value => updateField("radioAtmosphereEnabled", value)} />
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div className="space-y-3">
                   <Label className="text-xs font-semibold">Cor principal dos elementos</Label>
                   <div className="flex items-center gap-3">
                     <input type="color" value={theme.radioAtmosphereBlue || "#0757a6"} onChange={e => updateField("radioAtmosphereBlue", e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                     <span className="text-xs font-mono text-muted-foreground">{theme.radioAtmosphereBlue || "#0757a6"}</span>
                   </div>
                 </div>
                 <div className="space-y-3">
                   <Label className="text-xs font-semibold">Cor de destaque</Label>
                   <div className="flex items-center gap-3">
                     <input type="color" value={theme.radioAtmosphereYellow || "#e5bd20"} onChange={e => updateField("radioAtmosphereYellow", e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                     <span className="text-xs font-mono text-muted-foreground">{theme.radioAtmosphereYellow || "#e5bd20"}</span>
                   </div>
                 </div>
               </div>
               <div className="space-y-3">
                 <div className="flex items-center justify-between gap-3">
                   <Label className="text-xs font-semibold">Intensidade visual</Label>
                   <span className="text-sm font-bold tabular-nums text-foreground">{theme.radioAtmosphereIntensity ?? 88}%</span>
                 </div>
                 <input type="range" min="10" max="100" step="5" value={theme.radioAtmosphereIntensity ?? 88} onChange={e => updateField("radioAtmosphereIntensity", Number(e.target.value))} disabled={theme.radioAtmosphereEnabled === false} className="w-full accent-primary disabled:opacity-40" />
                 <div className="flex justify-between text-[11px] text-muted-foreground"><span>Discreto</span><span>Mais destacado</span></div>
               </div>
             </CardContent>
           </Card>
           <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground">
             <CardHeader className="p-6 border-b border-border/50">
               <CardTitle className="text-base font-bold text-foreground">Cores da página de Programação</CardTitle>
               <CardDescription className="text-sm">Altere separadamente o fundo geral da página e o fundo dos cartões dos programas. Depois clique em Publicar Mudanças.</CardDescription>
             </CardHeader>
             <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="space-y-2">
                 <Label className="text-xs font-semibold">Fundo geral da página</Label>
                 <div className="flex items-center gap-3">
                   <input type="color" value={theme.schedulePageBg || "#ffffff"} onChange={e => updateField("schedulePageBg", e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                   <span className="text-xs font-mono text-muted-foreground">{theme.schedulePageBg || "#ffffff"}</span>
                 </div>
               </div>
               <div className="space-y-2">
                 <Label className="text-xs font-semibold">Fundo das abas dos dias (não selecionadas)</Label>
                 <div className="flex items-center gap-3">
                   <input type="color" value={theme.scheduleTabBg || "#252b36"} onChange={e => updateField("scheduleTabBg", e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                   <span className="text-xs font-mono text-muted-foreground">{theme.scheduleTabBg || "#252b36"}</span>
                 </div>
               </div>
               <div className="space-y-2">
                  <Label className="text-xs font-semibold">Texto das abas não selecionadas</Label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={theme.scheduleTabTextColor || "#cbd5e1"} onChange={e => updateField("scheduleTabTextColor", e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                    <span className="text-xs font-mono text-muted-foreground">{theme.scheduleTabTextColor || "#cbd5e1"}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Fundo da aba selecionada</Label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={theme.scheduleTabSelectedBg || "#002e5d"} onChange={e => updateField("scheduleTabSelectedBg", e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                    <span className="text-xs font-mono text-muted-foreground">{theme.scheduleTabSelectedBg || "#002e5d"}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Texto da aba selecionada</Label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={theme.scheduleTabSelectedTextColor || "#ffffff"} onChange={e => updateField("scheduleTabSelectedTextColor", e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                    <span className="text-xs font-mono text-muted-foreground">{theme.scheduleTabSelectedTextColor || "#ffffff"}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Borda das abas dos dias</Label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={theme.scheduleTabBorderColor || "#64748b"} onChange={e => updateField("scheduleTabBorderColor", e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                    <span className="text-xs font-mono text-muted-foreground">{theme.scheduleTabBorderColor || "#64748b"}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Fundo dos cartões dos programas</Label>
                 <div className="flex items-center gap-3">
                   <input type="color" value={theme.scheduleCardBg || "#252b36"} onChange={e => updateField("scheduleCardBg", e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                   <span className="text-xs font-mono text-muted-foreground">{theme.scheduleCardBg || "#252b36"}</span>
                 </div>
               </div>
               <div className="sm:col-span-2 border-t border-border pt-5">
                 <h4 className="mb-4 text-sm font-bold text-foreground">Cores dos textos</h4>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                   {([
                     ["scheduleHeadingColor", "Título principal da página", "#002e5d"],
                     ["scheduleTitleColor", "Títulos dos programas", "#ffffff"],
                     ["scheduleTextColor", "Nome dos locutores", "#f1f5f9"],
                     ["scheduleMutedColor", "Textos secundários e abas", "#cbd5e1"],
                     ["scheduleTimeColor", "Horários e detalhes", "#ffed32"],
                   ] as const).map(([field, label, fallback]) => (
                     <div key={field} className="space-y-2">
                       <Label className="text-xs font-semibold">{label}</Label>
                       <div className="flex items-center gap-3">
                         <input type="color" value={(theme as any)[field] || fallback} onChange={e => updateField(field as keyof ThemeConfig, e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                         <span className="text-xs font-mono text-muted-foreground">{(theme as any)[field] || fallback}</span>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
               <div className="sm:col-span-2 grid grid-cols-2 gap-3 rounded-xl p-4" style={{ backgroundColor: theme.schedulePageBg || "#ffffff" }}>
                 <div className="rounded-lg p-4 text-sm font-bold" style={{ backgroundColor: theme.scheduleCardBg || "#252b36", color: "#ffffff" }}>Cartão de exemplo</div>
                 <div className="rounded-lg p-4 text-sm font-bold" style={{ backgroundColor: theme.scheduleCardBg || "#252b36", color: "#ffffff" }}>Programação</div>
               </div>
             </CardContent>
           </Card>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground">
                 <CardHeader className="p-6 border-b border-border/50">
                    <CardTitle className="text-base font-bold text-foreground">Fundo do Slide Principal</CardTitle>
                    <CardDescription className="text-sm">Controla a cor que aparece atrás das imagens do carrossel no topo do site.</CardDescription>
                 </CardHeader>
                 <CardContent className="p-6 space-y-3">
                    <Label className="text-xs font-semibold text-muted-foreground">Cor de fundo</Label>
                    <div className="flex items-center gap-4">
                       <input type="color" value={theme.heroBackgroundColor || "#ffffff"} onChange={e => updateField("heroBackgroundColor", e.target.value)} className="h-12 w-20 cursor-pointer rounded-md border border-border bg-background p-1" />
                       <span className="text-sm font-mono text-muted-foreground">{theme.heroBackgroundColor || "#ffffff"}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Padrão definido como branco (#FFFFFF).</p>
                 </CardContent>
              </Card>
              <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground">
                 <CardHeader className="p-6 border-b border-border/50">
                    <CardTitle className="text-base font-bold text-foreground">Cor da Barra do Player</CardTitle>
                    <CardDescription className="text-sm">Personalize o fundo da barra fixa do player de rádio, na parte inferior do site.</CardDescription>
                 </CardHeader>
                 <CardContent className="p-6 space-y-3">
                    <Label className="text-xs font-semibold text-muted-foreground">Cor de fundo</Label>
                    <div className="flex items-center gap-4">
                       <input type="color" value={theme.playerBarBg || "#ffffff"} onChange={e => updateField("playerBarBg", e.target.value)} className="h-12 w-20 cursor-pointer rounded-md border border-border bg-background p-1" />
                       <span className="text-sm font-mono text-muted-foreground">{theme.playerBarBg || "#ffffff"}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Padrão definido como branco (#FFFFFF).</p>
                 </CardContent>
              </Card>
              <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground">
                 <CardHeader className="p-6 border-b border-border/50">
                    <CardTitle className="text-base font-bold text-foreground">Cores do Texto e dos Controles do Player</CardTitle>
                    <CardDescription className="text-sm">Ajuste a leitura e o contraste dos textos e ícones da barra inferior, nos temas claro e escuro.</CardDescription>
                 </CardHeader>
                 <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="space-y-3">
                       <Label className="text-xs font-semibold text-muted-foreground">Texto principal</Label>
                       <input type="color" value={theme.playerTextPrimary || "#002e5d"} onChange={e => updateField("playerTextPrimary", e.target.value)} className="h-12 w-full cursor-pointer rounded-md border border-border bg-background p-1" />
                       <span className="text-xs font-mono text-muted-foreground">{theme.playerTextPrimary || "#002e5d"}</span>
                    </div>
                    <div className="space-y-3">
                       <Label className="text-xs font-semibold text-muted-foreground">Texto secundário</Label>
                       <input type="color" value={theme.playerTextSecondary || "#64748b"} onChange={e => updateField("playerTextSecondary", e.target.value)} className="h-12 w-full cursor-pointer rounded-md border border-border bg-background p-1" />
                       <span className="text-xs font-mono text-muted-foreground">{theme.playerTextSecondary || "#64748b"}</span>
                    </div>
                    <div className="space-y-3">
                       <Label className="text-xs font-semibold text-muted-foreground">Ícones e controles</Label>
                       <input type="color" value={theme.playerControlsColor || "#002e5d"} onChange={e => updateField("playerControlsColor", e.target.value)} className="h-12 w-full cursor-pointer rounded-md border border-border bg-background p-1" />
                       <span className="text-xs font-mono text-muted-foreground">{theme.playerControlsColor || "#002e5d"}</span>
                    </div>
                 </CardContent>
              </Card>
              <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground">
                 <CardHeader className="p-6 border-b border-border/50">
                    <CardTitle className="text-base font-bold text-foreground">Player — Página exclusiva</CardTitle>
                    <CardDescription className="text-sm">Personalize as cores da página de transmissão em /player. Estas opções não alteram a barra inferior do site.</CardDescription>
                 </CardHeader>
                 <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {([
                      ["playerPageBg", "Fundo da página", "#06172b"],
                      ["playerPageText", "Texto principal", "#ffffff"],
                      ["playerPageMuted", "Textos secundários", "#9aa9ba"],
                      ["playerPageAccent", "Indicador ao vivo", "#ef4444"],
                      ["playerPageButtonBg", "Fundo do botão Play/Pause", "#ffffff"],
                      ["playerPageButtonText", "Ícone do botão Play/Pause", "#06172b"],
                      ["playerPageArtworkBg", "Fundo da imagem do programa", "#102b49"],
                    ] as const).map(([field, label, fallback]) => (
                      <div key={field} className="space-y-2">
                        <Label className="text-xs font-semibold">{label}</Label>
                        <div className="flex items-center gap-3">
                          <input type="color" value={(theme as any)[field] || fallback} onChange={e => updateField(field as keyof ThemeConfig, e.target.value)} className="h-11 w-16 cursor-pointer rounded-md border border-border bg-background p-1" />
                          <span className="text-xs font-mono text-muted-foreground">{(theme as any)[field] || fallback}</span>
                        </div>
                      </div>
                    ))}
                    <div className="sm:col-span-2 rounded-xl p-5 flex items-center justify-center gap-4" style={{ background: theme.playerPageBg || "#06172b", color: theme.playerPageText || "#ffffff" }}>
                      <span className="text-sm font-semibold">Prévia do player</span>
                      <span className="rounded-full w-10 h-10 flex items-center justify-center" style={{ background: theme.playerPageButtonBg || "#ffffff", color: theme.playerPageButtonText || "#06172b" }}>▶</span>
                      <span className="text-xs" style={{ color: theme.playerPageMuted || "#9aa9ba" }}>Programação no ar</span>
                    </div>
                 </CardContent>
              </Card>
              <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground">
                 <CardHeader className="p-6 border-b border-border/50">
                    <CardTitle className="text-base font-bold text-foreground">Cidade Padrão</CardTitle>
                    <CardDescription className="text-sm">Define a localização base exibida no site</CardDescription>
                 </CardHeader>
                 <CardContent className="p-8 pt-0">
                    <div className="flex items-center gap-4 bg-gray-50 p-6 rounded-none border border-gray-100 text-[#002e5d]">
                       <MapPin className="w-6 h-6 text-red-500" />
                       <Input value={theme.weatherCity} onChange={e => updateField("weatherCity", e.target.value)} className="rounded-none border-none bg-transparent font-black uppercase text-lg h-auto p-0 focus-visible:ring-0" placeholder="Ex: São Paulo" />
                    </div>
                 </CardContent>
              </Card>

              <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground">
                 <CardHeader className="p-6 border-b border-border/50">
                    <CardTitle className="text-base font-bold text-foreground">Cores do Plantão</CardTitle>
                 </CardHeader>
                 <CardContent className="p-8 pt-0 grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Fundo Plantão</Label>
                       <input type="color" value={theme.plantaoCardBg} onChange={e => updateField("plantaoCardBg", e.target.value)} className="w-full h-10 rounded-none cursor-pointer border-2" />
                    </div>
                    <div className="space-y-3">
                       <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Texto Plantão</Label>
                       <input type="color" value={theme.plantaoCardTextColor} onChange={e => updateField("plantaoCardTextColor", e.target.value)} className="w-full h-10 rounded-none cursor-pointer border-2" />
                    </div>
                 </CardContent>
              </Card>
           </div>
        </TabsContent>

        {/* --- VISIBILIDADE TAB --- */}
        <TabsContent value="visibilidade" className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
           <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground overflow-hidden">
              <CardHeader className="p-6 border-b border-border/50">
                 <CardTitle className="text-base font-bold text-foreground">Modularidade do Site</CardTitle>
                 <CardDescription className="text-sm mt-1">Ative ou oculte seções completas do site</CardDescription>
              </CardHeader>
              <CardContent className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[
                   { l: "Notícias", f: "showNews", p: "vis_noticias" },
                   { l: "Galeria", f: "showGallery", p: "vis_galeria" },
                   { l: "Top Songs", f: "showTopSongs", p: "vis_top3" },
                   { l: "Sobre", f: "showAbout", p: "vis_sobre" },
                   { l: "Promoções", f: "showPromos", p: "vis_promos" },
                   { l: "Programas", f: "showProgramas", p: "vis_programas" },
                   { l: "Locutores", f: "showLocutores", p: "vis_locutores" },
                   { l: "Slides", f: "showSlides", p: "vis_slides" },
                   { l: "Pedidos", f: "showPedidos", p: "vis_pedidos" },
                   { l: "Clima", f: "showWeather", p: "vis_clima" },
                   { l: "Patrocinadores", f: "showSponsors", p: "vis_sponsors" },
                   { l: "Voltar ao Topo", f: "showBackToTop", p: "vis_topo" },
                   { l: "Entretenimento", f: "showEntretenimento", p: "vis_news" },
                   { l: "Redes Sociais", f: "showSocial", p: "aparencia" }
                 ].map(item => {
                   const canChange = isSuperAdmin || hasPermission("aparencia") || hasPermission("visibilidade") || hasPermission(item.p);
                   if (!canChange) return null;

                   return (
                     <div key={item.f} className="flex items-center justify-between p-6 bg-gray-50 rounded-none border border-gray-100 hover:border-emerald-200 transition-all">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">{item.l}</span>
                        <Switch checked={(theme as any)[item.f]} onCheckedChange={v => updateField(item.f as any, v)} />
                     </div>
                   );
                 })}
              </CardContent>
           </Card>

           {/* SEÇÃO MANUTENÇÃO */}
           <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground overflow-hidden mt-8">
              <CardHeader className="p-6 border-b border-border/50">
                 <CardTitle className="text-base font-bold text-red-500 flex items-center gap-2">
                   <Settings className="w-5 h-5 animate-spin" /> Modo Manutenção
                 </CardTitle>
                 <CardDescription className="text-sm mt-1">Tire o site do ar para os ouvintes, mantendo apenas o admin acessível</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                 <div className="flex items-center justify-between p-8 bg-black/5 rounded-none border border-black/5">
                   <div className="space-y-1">
                     <p className="text-sm font-black text-slate-900 uppercase italic">Ativar Modo Manutenção?</p>
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Os ouvintes verão apenas a página de manutenção.</p>
                   </div>
                   <Switch checked={theme.showMaintenance} onCheckedChange={v => updateField("showMaintenance", v)} className="data-[state=checked]:bg-red-600" />
                 </div>

                 <div className="space-y-3">
                   <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Mensagem de Manutenção</Label>
                   <textarea 
                     value={theme.maintenanceMessage} 
                     onChange={e => updateField("maintenanceMessage", e.target.value)} 
                     placeholder="Ex: Estamos em manutenção..."
                     className="w-full h-32 rounded-none border-gray-100 bg-gray-50 p-6 text-sm font-medium focus:ring-2 focus:ring-red-600/20 transition-all outline-none"
                   />
                 </div>
              </CardContent>
           </Card>
        </TabsContent>

        {/* --- WHITE LABEL TAB --- */}
        {isSuperAdmin && (
          <TabsContent value="whitelabel" className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <Card className="rounded-xl border border-border shadow-sm bg-card text-card-foreground overflow-hidden">
               <CardHeader className="p-6 border-b border-border/50">
                 <CardTitle className="text-base font-bold text-foreground">Personalização de Marca (Painel)</CardTitle>
                 <CardDescription className="text-sm mt-1">Configure as cores do ambiente administrativo</CardDescription>
               </CardHeader>
               <CardContent className="p-8 space-y-12">
                  <section className="space-y-5">
                    <div><h3 className="text-sm font-bold text-foreground">Aparência do menu de configurações</h3><p className="text-xs text-muted-foreground mt-1">Todas estas opções controlam os cartões de navegação exibidos nesta tela.</p></div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                      {[
                        ["Fundo do degradê (início)","adminSettingsBg","#f1f5f9"],
                        ["Fundo do degradê (final)","adminSettingsBgEnd","#e2e8f0"],
                        ["Fundo dos cartões","adminSettingsCardBg","#ffffff"],
                        ["Borda dos cartões","adminSettingsCardBorder","#dbe3ee"],
                        ["Título e nomes","adminSettingsTitleColor","#002e5d"],
                        ["Descrições","adminSettingsDescriptionColor","#64748b"],
                        ["Ícones","adminSettingsIconColor","#d6a900"],
                        ["Fundo selecionado","adminSettingsActiveBg","#002e5d"],
                        ["Texto selecionado","adminSettingsActiveText","#ffffff"],
                      ].map(([label, field, fallback]) => (
                        <div className="space-y-2" key={field}>
                          <Label className="text-xs font-semibold">{label}</Label>
                          <input type="color" aria-label={label} value={(theme as any)[field] || fallback} onChange={e => updateField(field as keyof ThemeConfig, e.target.value)} className="w-full h-11 rounded-lg cursor-pointer border p-1" />
                        </div>
                      ))}
                    </div>
                    <div className="rounded-xl p-4" style={{ background: `linear-gradient(135deg, ${theme.adminSettingsBg || "#f1f5f9"}, ${theme.adminSettingsBgEnd || "#e2e8f0"})` }}>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-lg border p-3" style={{ background: theme.adminSettingsCardBg || "#fff", borderColor: theme.adminSettingsCardBorder || "#dbe3ee", color: theme.adminSettingsTitleColor || "#002e5d" }}><Palette className="w-5 h-5 mb-2" style={{ color: theme.adminSettingsIconColor || "#d6a900" }}/><strong className="text-xs block">Cartão normal</strong><span className="text-[10px]" style={{ color: theme.adminSettingsDescriptionColor || "#64748b" }}>Descrição da seção</span></div>
                        <div className="rounded-lg border p-3" style={{ background: theme.adminSettingsActiveBg || "#002e5d", borderColor: theme.adminSettingsCardBorder || "#dbe3ee", color: theme.adminSettingsActiveText || "#fff" }}><Palette className="w-5 h-5 mb-2"/><strong className="text-xs block">Cartão selecionado</strong><span className="text-[10px] opacity-75">Prévia do estado ativo</span></div>
                      </div>
                    </div>
                  </section>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                     <div className="space-y-4">
                        <Label className="text-[9px] font-black uppercase text-gray-400 text-center block">Fundo Sidebar</Label>
                        <input type="color" value={theme.adminBlue} onChange={e => updateField("adminBlue", e.target.value)} className="w-full h-16 rounded-none cursor-pointer border-4 border-gray-50" />
                     </div>
                     <div className="space-y-4">
                        <Label className="text-[9px] font-black uppercase text-gray-400 text-center block">Destaque</Label>
                        <input type="color" value={theme.adminYellow} onChange={e => updateField("adminYellow", e.target.value)} className="w-full h-16 rounded-none cursor-pointer border-4 border-gray-50" />
                     </div>
                     <div className="space-y-4">
                        <Label className="text-[9px] font-black uppercase text-gray-400 text-center block">Texto Ativo</Label>
                        <input type="color" value={theme.adminText} onChange={e => updateField("adminText", e.target.value)} className="w-full h-16 rounded-none cursor-pointer border-4 border-gray-50" />
                     </div>
                     <div className="space-y-4">
                        <Label className="text-[9px] font-black uppercase text-gray-400 text-center block">Degradê Início</Label>
                        <input type="color" value={theme.adminHeaderGradStart} onChange={e => updateField("adminHeaderGradStart", e.target.value)} className="w-full h-16 rounded-none cursor-pointer border-4 border-gray-50" />
                     </div>
                  </div>
                  
                  <div className="pt-8 border-t border-gray-50 text-center">
                     <Button 
                       variant="ghost" 
                       onClick={() => {
                        updateField("adminBlue", "#002e5d");
                        updateField("adminYellow", "#ffed32");
                        updateField("adminText", "#ffffff");
                        toast.success("Restaurado para o padrão!");
                       }}
                       className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors"
                     >
                       Restaurar Cores de Fábrica
                     </Button>
                  </div>
               </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default AdminAparencia;
