export interface Sponsor {
  id: string;
  nome: string;
  logo: string;
  url?: string;
}

export interface Promo {
  id: string;
  titulo: string;
  imagem: string;
  formato?: "16:9" | "9:16";
  link?: string;
  ativa: boolean;
}

// Store for theme/colors customization
export interface ThemeConfig {
  background: string;
  foreground: string;
  card: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  headerBg: string;
  navBg: string;
  // Text Colors
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textAccent: string;
  textTitle: string;
  textContent: string;
  textDetail: string;
  // Branding
  logo?: string;
  radioName?: string;
  favicon?: string;
  radioFreq: string;
  playerOpenUrl: string;
  // Brand Colors (Hex)
  clubeBlue: string;
  clubeYellow: string;
  clubeRed: string;
  // Hero carousel background
  heroBackgroundColor?: string;
  // Main radio player bar background
  playerBarBg?: string;
  // Player bar foreground colors
  playerTextPrimary?: string;
  playerTextSecondary?: string;
  playerControlsColor?: string;
  // Gradients
  primaryGradient?: string;
  secondaryGradient?: string;
  backgroundGradient?: string;
  headerGradStart?: string;
  headerGradEnd?: string;
  headerGradient?: string;
  headerTextColor?: string;
  // Layout
  topSongsPosition: 'hero' | 'gallery' | 'news' | 'contact';
  pedidoPosition: 'left' | 'center' | 'right';
  playerPosition: 'left' | 'center' | 'right';
  // Visibility toggles
  showTopSongs: boolean;
  showGallery: boolean;
  showNews: boolean;
  showAbout: boolean;
  showWeather: boolean;
  showProgramas: boolean;
  showLocutores: boolean;
  showSlides: boolean;
  showPedidos: boolean;
  showPromos: boolean;
  showSponsors: boolean;
  showBackToTop: boolean;
  showEntretenimento: boolean;
  showSocial: boolean;
  showMaintenance: boolean;
  maintenanceMessage: string;
  // Weather settings
  weatherCity: string;
  // Sponsor settings
  sponsorsPosition: 'left' | 'center' | 'right';
  topSongsAlignment: 'left' | 'center' | 'right';
  weatherPosition: 'left' | 'center' | 'right';
  // Dynamic Content
  sponsors?: Sponsor[];
  promos?: Promo[];
  // Dynamic Labels
  labels: {
    heroReadMore: string;
    newsTitle: string;
    newsSubtitle: string;
    topSongsTitle: string;
    topSongsSubtitle: string;
    galleryTitle: string;
    gallerySubtitle: string;
    aboutTitle: string;
    aboutSubtitle: string;
    sponsorsTitle: string;
    sponsorsSubtitle: string;
    entertainmentTitle: string;
    entertainmentSubtitle: string;
    promosTitle: string;
    promosSubtitle: string;
    playerLocation: string;
    playerLive: string;
    playerSchedule: string;
    playerOpen: string;
    navHome: string;
    navPromos: string;
    navEntertainment: string;
    navMusic: string;
    navSchedule: string;
    navAbout: string;
    navContact: string;
    footerAbout: string;
    footerRights: string;
    searchPlaceholder: string;
    btnMore: string;
    btnSend: string;
    labelOnAir: string;
  };
  navMenus?: { label: string; href: string }[];
  // Admin Panel (Back-end) Colors & Brand
  adminSettingsBg?: string;
  adminSettingsBgEnd?: string;
  adminSettingsCardBg?: string;
  adminSettingsCardBorder?: string;
  adminSettingsTitleColor?: string;
  adminSettingsDescriptionColor?: string;
  adminSettingsIconColor?: string;
  adminSettingsActiveBg?: string;
  adminSettingsActiveText?: string;
  adminBlue: string;
  adminYellow: string;
  adminText: string;
  adminSidebarText: string;
  adminContentTitle: string;
  adminCardText: string;
  adminHeaderGradStart: string;
  adminHeaderGradEnd: string;
  adminLogo?: string;
  logoCircleColor1?: string;
  logoCircleColor2?: string;
  footerLogoColor1?: string;
  footerLogoColor2?: string;
  // Navigation Granular Colors
  navItemColor?: string;
  navItemHoverColor?: string;
  navItemActiveColor?: string;
  navItemActiveTextColor?: string;
  // Live Player Granular Colors
  playerLiveBg?: string;
  playerLiveText?: string;
  playerLiveBorderColor?: string;
  playerLiveBorderSize?: string;
  showPlayerLiveBorder?: boolean;
  // Standalone player page colors
  playerPageBg?: string;
  playerPageText?: string;
  playerPageMuted?: string;
  playerPageAccent?: string;
  playerPageButtonBg?: string;
  playerPageButtonText?: string;
  playerPageArtworkBg?: string;
  // Global public radio atmosphere
  radioAtmosphereEnabled?: boolean;
  radioAtmosphereIntensity?: number;
  radioAtmosphereBlue?: string;
  radioAtmosphereYellow?: string;
  // Schedule page colors
  schedulePageBg?: string;
  scheduleTabBg?: string;
  scheduleTabTextColor?: string;
  scheduleTabSelectedBg?: string;
  scheduleTabSelectedTextColor?: string;
  scheduleTabBorderColor?: string;
  scheduleCardBg?: string;
  scheduleHeadingColor?: string;
  scheduleTitleColor?: string;
  scheduleTextColor?: string;
  scheduleMutedColor?: string;
  scheduleTimeColor?: string;
  // News / Plantão Colors
  plantaoTitleColor?: string;
  plantaoSubtitleColor?: string;
  plantaoLineColor?: string;
  plantaoCardBg?: string;
  plantaoCardTextColor?: string;
  // Highlights / Global Buttons
  highlightBtnBg?: string;
  highlightBtnText?: string;
  highlightBtnHoverBg?: string;
}

export const DEFAULT_THEME: ThemeConfig = {
  background: "0 0% 100%",
  foreground: "222.2 84% 4.9%",
  card: "0 0% 100%",
  primary: "211 100% 18%",
  primaryForeground: "210 40% 98%",
  secondary: "48 100% 50%",
  secondaryForeground: "222.2 47.4% 11.2%",
  muted: "210 40% 96.1%",
  mutedForeground: "215.4 16.3% 46.9%",
  border: "214.3 31.8% 91.4%",
  headerBg: "211 100% 18%",
  navBg: "211 100% 18%",
  textPrimary: "#002e5d",
  textSecondary: "#ffed32",
  textMuted: "#64748b",
  textAccent: "#ff8c00",
  textTitle: "#002e5d",
  textContent: "#475569",
  textDetail: "#ff8c00",
  radioFreq: "87.9",
  radioName: "IMPACTO",
  logo: "",
  favicon: "",
  playerOpenUrl: "/player",
  clubeBlue: "#002e5d",
  clubeYellow: "#ffed32",
  clubeRed: "#ff8c00",
  heroBackgroundColor: "#ffffff",
  playerBarBg: "#ffffff",
  playerTextPrimary: "#002e5d",
  playerTextSecondary: "#64748b",
  playerControlsColor: "#002e5d",
  headerGradStart: "#002e5d",
  headerGradEnd: "#001a35",
  headerTextColor: "#ffffff",
  topSongsPosition: 'hero',
  pedidoPosition: 'center',
  playerPosition: 'center',
  showTopSongs: true,
  showGallery: true,
  showNews: true,
  showAbout: true,
  showWeather: true,
  showProgramas: true,
  showLocutores: true,
  showSlides: true,
  showPedidos: true,
  showPromos: true,
  showSponsors: true,
  showBackToTop: true,
  showEntretenimento: true,
  showSocial: true,
  showMaintenance: false,
  maintenanceMessage: "Estamos realizando manutenções em nosso portal para melhor atendê-los. Voltaremos em breve com muitas novidades!",
  weatherCity: 'Brasília',
  sponsorsPosition: 'center',
  topSongsAlignment: 'center',
  weatherPosition: 'left',
  sponsors: [],
  promos: [],
  navMenus: [
    { label: "AO VIVO", href: "/" },
    { label: "PROMOÇÕES", href: "#promocoes" },
    { label: "ENTRETENIMENTO", href: "#entretenimento" },
    { label: "MÚSICA", href: "#musica" },
    { label: "PROGRAMAÇÃO", href: "/programacao" },
    { label: "A RÁDIO", href: "#sobre" },
    { label: "CONTATO", href: "#contato" },
  ],
  labels: {
    heroReadMore: "LEIA A NOTÍCIA",
    newsTitle: "Plantão",
    newsSubtitle: "Impacto",
    topSongsTitle: "Top 3",
    topSongsSubtitle: "Impacto",
    galleryTitle: "Momentos",
    gallerySubtitle: "Vips",
    aboutTitle: "Sobre a",
    aboutSubtitle: "Impacto",
    sponsorsTitle: "Apoio",
    sponsorsSubtitle: "Cultural",
    entertainmentTitle: "Canal",
    entertainmentSubtitle: "Entretenimento",
    promosTitle: "Fique por",
    promosSubtitle: "Dentro!",
    playerLocation: "Você está em:",
    playerLive: "AO VIVO",
    playerSchedule: "Ver Programação",
    playerOpen: "Abrir Player",
    navHome: "AO VIVO",
    navPromos: "PROMOÇÕES",
    navEntertainment: "ENTRETENIMENTO",
    navMusic: "MÚSICA",
    navSchedule: "PROGRAMAÇÃO",
    navAbout: "A RÁDIO",
    navContact: "CONTATO",
    footerAbout: "A rádio que toca você com a melhor programação, música de qualidade e informação em tempo real.",
    footerRights: "Todos os direitos reservados.",
    searchPlaceholder: "Buscar na rádio...",
    btnMore: "CARREGAR MAIS",
    btnSend: "ENVIAR PEDIDO",
    labelOnAir: "NO AR AGORA",
  },
  adminSettingsBg: "#f1f5f9",
  adminSettingsBgEnd: "#e2e8f0",
  adminSettingsCardBg: "#ffffff",
  adminSettingsCardBorder: "#dbe3ee",
  adminSettingsTitleColor: "#002e5d",
  adminSettingsDescriptionColor: "#64748b",
  adminSettingsIconColor: "#d6a900",
  adminSettingsActiveBg: "#002e5d",
  adminSettingsActiveText: "#ffffff",
  adminBlue: "#002e5d",
  adminYellow: "#ffed32",
  adminText: "#ffffff",
  adminSidebarText: "rgba(255,255,255,0.8)",
  adminContentTitle: "#002e5d",
  adminCardText: "#18181b",
  adminHeaderGradStart: "#ffffff",
  adminHeaderGradEnd: "#f1f5f9",
  logoCircleColor1: "#ffed32",
  logoCircleColor2: "#ff8c00",
  footerLogoColor1: "#ffffff",
  footerLogoColor2: "#f3f4f6",
  // New Granular Defaults
  navItemColor: "#ffffff",
  navItemHoverColor: "#ffed32",
  navItemActiveColor: "#ffed32",
  navItemActiveTextColor: "#002e5d",
  playerLiveBg: "#ff8c00",
  playerLiveText: "#ffffff",
  playerLiveBorderColor: "#ffffff",
  playerLiveBorderSize: "8px",
  showPlayerLiveBorder: true,
  playerPageBg: "#06172b",
  playerPageText: "#ffffff",
  playerPageMuted: "#9aa9ba",
  playerPageAccent: "#ef4444",
  playerPageButtonBg: "#ffffff",
  playerPageButtonText: "#06172b",
  playerPageArtworkBg: "#102b49",
  radioAtmosphereEnabled: true,
  radioAtmosphereIntensity: 88,
  radioAtmosphereBlue: "#0757a6",
  radioAtmosphereYellow: "#e5bd20",
  schedulePageBg: "#ffffff",
  scheduleTabBg: "#252b36",
  scheduleTabTextColor: "#cbd5e1",
  scheduleTabSelectedBg: "#002e5d",
  scheduleTabSelectedTextColor: "#ffffff",
  scheduleTabBorderColor: "#64748b",
  scheduleCardBg: "#252b36",
  scheduleHeadingColor: "#002e5d",
  scheduleTitleColor: "#ffffff",
  scheduleTextColor: "#f1f5f9",
  scheduleMutedColor: "#cbd5e1",
  scheduleTimeColor: "#ffed32",
  plantaoTitleColor: "#002e5d",
  plantaoSubtitleColor: "#002e5d",
  plantaoLineColor: "#002e5d",
  plantaoCardBg: "#ffffff",
  plantaoCardTextColor: "#18181b",
  highlightBtnBg: "#ffed32",
  highlightBtnText: "#002e5d",
  highlightBtnHoverBg: "#ffdb00",
};

export function getThemeConfig(): ThemeConfig {
  return { ...DEFAULT_THEME };
}

export function saveThemeConfig(config: ThemeConfig) {
  applyTheme(config);
}

export function applyTheme(config: ThemeConfig) {
  const root = document.documentElement;
  // HSL Variables
  root.style.setProperty("--background", config.background || "0 0% 100%");
  root.style.setProperty("--foreground", config.foreground || "222.2 84% 4.9%");
  root.style.setProperty("--card", config.card || config.background || "0 0% 100%");
  root.style.setProperty("--card-foreground", config.foreground || "222.2 84% 4.9%");
  root.style.setProperty("--popover", config.card || "0 0% 100%");
  root.style.setProperty("--popover-foreground", config.foreground || "222.2 84% 4.9%");
  root.style.setProperty("--primary", config.primary || "211 100% 18%");
  root.style.setProperty("--primary-foreground", config.primaryForeground || "210 40% 98%");
  root.style.setProperty("--secondary", config.secondary || "48 100% 50%");
  root.style.setProperty("--secondary-foreground", config.secondaryForeground || "222.2 47.4% 11.2%");
  root.style.setProperty("--muted", config.muted || "210 40% 96.1%");
  root.style.setProperty("--muted-foreground", config.mutedForeground || "215.4 16.3% 40%");
  root.style.setProperty("--accent", "33 100% 50%");
  root.style.setProperty("--accent-foreground", "222.2 47.4% 11.2%");
  root.style.setProperty("--border", config.border || "214.3 31.8% 88%");
  root.style.setProperty("--input", config.border || "214.3 31.8% 88%");
  root.style.setProperty("--ring", config.primary || "211 100% 35%");
  
  // Custom Dynamic Text Colors (Hex)
  root.style.setProperty("--text-primary", config.textPrimary);
  root.style.setProperty("--text-secondary", config.textSecondary);
  root.style.setProperty("--text-muted", config.textMuted);
  root.style.setProperty("--text-accent", config.textAccent);
  root.style.setProperty("--text-title", config.textTitle || config.textPrimary);
  root.style.setProperty("--text-content", config.textContent || "#475569");
  root.style.setProperty("--text-detail", config.textDetail || config.textAccent);
  
  // Brand Colors (Hex)
  root.style.setProperty("--clube-blue", config.clubeBlue);
  root.style.setProperty("--clube-yellow", config.clubeYellow);
  root.style.setProperty("--clube-red", config.clubeRed);
  root.style.setProperty("--header-grad-start", config.headerGradStart || "#002e5d");
  root.style.setProperty("--header-grad-end", config.headerGradEnd || "#001a35");
  root.style.setProperty("--header-text-color", config.headerTextColor || "#ffffff");
  root.style.setProperty("--player-bar-bg", config.playerBarBg || "#ffffff");
  root.style.setProperty("--player-text-primary", config.playerTextPrimary || "#002e5d");
  root.style.setProperty("--player-text-secondary", config.playerTextSecondary || "#64748b");
  root.style.setProperty("--player-controls-color", config.playerControlsColor || "#002e5d");

  // Admin Variables
  root.style.setProperty("--admin-settings-bg", config.adminSettingsBg || "#f1f5f9");
  root.style.setProperty("--admin-settings-bg-end", config.adminSettingsBgEnd || "#e2e8f0");
  root.style.setProperty("--admin-settings-card-bg", config.adminSettingsCardBg || "#ffffff");
  root.style.setProperty("--admin-settings-card-border", config.adminSettingsCardBorder || "#dbe3ee");
  root.style.setProperty("--admin-settings-title", config.adminSettingsTitleColor || "#002e5d");
  root.style.setProperty("--admin-settings-description", config.adminSettingsDescriptionColor || "#64748b");
  root.style.setProperty("--admin-settings-icon", config.adminSettingsIconColor || "#d6a900");
  root.style.setProperty("--admin-settings-active-bg", config.adminSettingsActiveBg || "#002e5d");
  root.style.setProperty("--admin-settings-active-text", config.adminSettingsActiveText || "#ffffff");
  root.style.setProperty("--admin-blue", config.adminBlue || "#002e5d");
  root.style.setProperty("--admin-yellow", config.adminYellow || "#ffed32");
  root.style.setProperty("--admin-text", config.adminText || "#ffffff");
  root.style.setProperty("--admin-sidebar-text", config.adminSidebarText || "rgba(255,255,255,0.6)");
  root.style.setProperty("--admin-content-title", config.adminContentTitle || "#002e5d");
  root.style.setProperty("--admin-card-text", config.adminCardText || "#475569");
  root.style.setProperty("--admin-header-grad-start", config.adminHeaderGradStart || "#ffffff");
  root.style.setProperty("--admin-header-grad-end", config.adminHeaderGradEnd || "#f8fafc");
  root.style.setProperty("--logo-circle-1", config.logoCircleColor1 || "#ffed32");
  root.style.setProperty("--logo-circle-2", config.logoCircleColor2 || "#ff8c00");
  root.style.setProperty("--footer-logo-1", config.footerLogoColor1 || "#ffffff");
  root.style.setProperty("--footer-logo-2", config.footerLogoColor2 || "#f3f4f6");

  // Global public radio atmosphere
  root.style.setProperty("--radio-atmosphere-display", config.radioAtmosphereEnabled === false ? "none" : "block");
  root.style.setProperty("--radio-atmosphere-opacity", String(Math.max(0, Math.min(100, config.radioAtmosphereIntensity ?? 88)) / 100));
  root.style.setProperty("--radio-atmosphere-blue", config.radioAtmosphereBlue || "#0757a6");
  root.style.setProperty("--radio-atmosphere-yellow", config.radioAtmosphereYellow || "#e5bd20");

  // New Granular Variables
  root.style.setProperty("--nav-item-color", config.navItemColor || config.headerTextColor || "#ffffff");
  root.style.setProperty("--nav-item-hover", config.navItemHoverColor || config.textSecondary || "#ffed32");
  root.style.setProperty("--nav-item-active", config.navItemActiveColor || config.textSecondary || "#ffed32");
  root.style.setProperty("--nav-item-active-text", config.navItemActiveTextColor || config.clubeBlue || "#002e5d");
  
  root.style.setProperty("--player-live-bg", config.playerLiveBg || config.clubeRed || "#ff8c00");
  root.style.setProperty("--player-live-text", config.playerLiveText || "#ffffff");
  root.style.setProperty("--player-live-border", config.playerLiveBorderColor || "#ffffff");
  root.style.setProperty("--player-live-border-size", config.showPlayerLiveBorder ? (config.playerLiveBorderSize || "8px") : "0px");
  
  root.style.setProperty("--schedule-page-bg", config.schedulePageBg || "#ffffff");
  root.style.setProperty("--schedule-tab-bg", config.scheduleTabBg || "#252b36");
  root.style.setProperty("--schedule-tab-text", config.scheduleTabTextColor || config.scheduleMutedColor || "#cbd5e1");
  root.style.setProperty("--schedule-tab-selected-bg", config.scheduleTabSelectedBg || config.scheduleHeadingColor || "#002e5d");
  root.style.setProperty("--schedule-tab-selected-text", config.scheduleTabSelectedTextColor || "#ffffff");
  root.style.setProperty("--schedule-tab-border", config.scheduleTabBorderColor || "#64748b");
  root.style.setProperty("--schedule-card-bg", config.scheduleCardBg || "#252b36");
  root.style.setProperty("--schedule-heading-color", config.scheduleHeadingColor || "#002e5d");
  root.style.setProperty("--schedule-title-color", config.scheduleTitleColor || "#ffffff");
  root.style.setProperty("--schedule-text-color", config.scheduleTextColor || "#f1f5f9");
  root.style.setProperty("--schedule-muted-color", config.scheduleMutedColor || "#cbd5e1");
  root.style.setProperty("--schedule-time-color", config.scheduleTimeColor || "#ffed32");
  root.style.setProperty("--plantao-title", config.plantaoTitleColor || config.clubeBlue || "#002e5d");
  root.style.setProperty("--plantao-subtitle", config.plantaoSubtitleColor || config.clubeBlue || "#002e5d");
  root.style.setProperty("--plantao-line", config.plantaoLineColor || config.clubeBlue || "#002e5d");
  root.style.setProperty("--plantao-card-bg", config.plantaoCardBg || "#ffffff");
  root.style.setProperty("--plantao-card-text", config.plantaoCardTextColor || "#18181b");
  
  root.style.setProperty("--highlight-btn-bg", config.highlightBtnBg || config.clubeYellow || "#ffed32");
  root.style.setProperty("--highlight-btn-text", config.highlightBtnText || config.clubeBlue || "#002e5d");
  root.style.setProperty("--highlight-btn-hover", config.highlightBtnHoverBg || "#ffdb00");
}
