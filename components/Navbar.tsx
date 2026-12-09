"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { withCampaignParams } from "@/lib/utm";

const SIGNUP_URL = "https://app.lumiaclin.com.br/#signup";

export interface NavLink {
  label: string;
  href: string;
  /** Submenu (abre no hover/foco no desktop; lista recuada no celular). */
  children?: { label: string; href: string; todos?: boolean }[];
}

// Padrão do site. A LP de tráfego pago passa a própria lista, com
// âncoras internas — lá cada link para fora é uma rota de fuga num
// clique que já foi pago.
const DEFAULT_LINKS: NavLink[] = [
  {
    label: "Como funciona",
    href: "/funcionalidades",
    children: [
      { label: "WhatsApp e Instagram no mesmo lugar", href: "/funcionalidades#conversas" },
      { label: "Do lead à venda no funil", href: "/funcionalidades#funil" },
      { label: "Agenda que confirma sozinha", href: "/funcionalidades#agenda" },
      { label: "Pacotes e sessões", href: "/funcionalidades#pacotes" },
      { label: "Financeiro e cobrança", href: "/funcionalidades#financeiro" },
      { label: "Fichas e contratos digitais", href: "/funcionalidades#contratos" },
      { label: "Todas as funcionalidades", href: "/funcionalidades", todos: true },
    ],
  },
  { label: "Sobre Nós", href: "/#sobre" },
  { label: "Planos", href: "/#planos" },
  {
    label: "Conteúdo",
    href: "/conteudo",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Guias completos", href: "/guias" },
      { label: "Glossário de gestão", href: "/glossario" },
      { label: "Calculadoras gratuitas", href: "/calculadoras" },
      { label: "Modelos e planilhas", href: "/modelos" },
      { label: "Todo o conteúdo", href: "/conteudo", todos: true },
    ],
  },
];

// curva "ease-out-expo": arranca rápido e assenta devagar
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

// Posição vertical onde medimos — fundo do pill (~68px do topo da viewport)
const DETECT_Y = 68;

type Theme = "dark" | "light";

// elementFromPoint retorna o próprio navbar (z-index alto), então
// varremos os rects das seções diretamente para saber qual cobre DETECT_Y.
function getThemeAtY(y: number): Theme {
  const sections = document.querySelectorAll<HTMLElement>("[data-navbar-theme]");
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= y && rect.bottom >= y) {
      return (section.dataset.navbarTheme as Theme) ?? "dark";
    }
  }
  return "dark";
}

// Estilos para cada tema
const styles: Record<Theme, {
  bg: string;
  border: string;
  shadow: string;
  linkColor: string;
  linkHoverBg: string;
  logoText: string;
  divider: string;
}> = {
  dark: {
    bg: "rgba(255, 255, 255, 0.12)",
    border: "rgba(255, 255, 255, 0.28)",
    shadow: "0 8px 32px rgba(0,0,0,0.20), inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -1px 0 rgba(255,255,255,0.08)",
    linkColor: "rgba(255,255,255,0.78)",
    linkHoverBg: "rgba(255,255,255,0.10)",
    logoText: "#ffffff",
    divider: "rgba(255,255,255,0.15)",
  },
  light: {
    bg: "rgba(255, 255, 255, 0.72)",
    border: "rgba(255, 255, 255, 0.75)",
    shadow: "0 8px 32px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.90), inset 0 -1px 0 rgba(0,0,0,0.04)",
    linkColor: "rgba(24,58,81,0.80)",
    linkHoverBg: "rgba(24,58,81,0.07)",
    logoText: "#183A51",
    divider: "rgba(24,58,81,0.12)",
  },
};

interface Props {
  /** Sobrescreve os links do site. */
  links?: NavLink[];
  /** Destino do logo — na LP aponta para o topo, não para a home. */
  logoHref?: string;
  /** No hero, começa como barra completa e se transforma no pill ao rolar. */
  morphFromHero?: boolean;
  /** Começa aberta (transparente, dentro do bloco do hero) e recolhe no
   *  pill com uma animação assim que a pessoa rola; volta a abrir no topo. */
  expandAtTop?: boolean;
}

export default function Navbar({
  links = DEFAULT_LINKS,
  logoHref = "/",
  morphFromHero = false,
  expandAtTop = false,
}: Props) {
  const morph = morphFromHero || expandAtTop;
  const [theme, setTheme] = useState<Theme>("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  // submenu do desktop: qual item está aberto e onde ancorar
  const [drop, setDrop] = useState<{ href: string; left: number } | null>(null);
  const dropItem = links.find((l) => l.href === drop?.href);
  // fecha com um pequeno atraso: atravessar o vão até o painel não fecha o menu
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setDrop(null), 160);
  };
  const openDrop = (l: NavLink, el: HTMLElement) => {
    cancelClose();
    const header = el.closest("header");
    if (!l.children || !header) return setDrop(null);
    const left = el.getBoundingClientRect().left - header.getBoundingClientRect().left;
    setDrop({ href: l.href, left });
  };
  useEffect(() => cancelClose, []);
  const ctaDesktopRef = useRef<HTMLAnchorElement>(null);
  const ctaMobileRef = useRef<HTMLAnchorElement>(null);
  const { scrollY } = useScroll();
  const morphTarget = useTransform(scrollY, [0, 120], [0, 1], {
    clamp: true,
  });
  // expandAtTop: não segue o scroll pixel a pixel. Vira 0 ou 1 e a mola
  // anima a transição inteira (recolher no 1º scroll, abrir de volta no topo).
  const toggled = useMotionValue(0);
  const morphProgress = useSpring(
    expandAtTop ? toggled : morphTarget,
    expandAtTop
      ? { stiffness: 170, damping: 26, mass: 0.6, restDelta: 0.001 }
      : { stiffness: 260, damping: 34, mass: 0.34, restDelta: 0.001 },
  );
  useEffect(() => {
    if (!expandAtTop) return;
    const sync = () => toggled.set(window.scrollY > 4 ? 1 : 0);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, [expandAtTop, toggled]);

  // inverso do progresso, para interpolar larguras com min() no CSS
  const openShare = useTransform(morphProgress, (p) => 1 - p);

  const desktopTop = useTransform(morphProgress, [0, 1], [expandAtTop ? 12 : 0, 20]);
  const desktopViewportWidth = useTransform(morphProgress, [0, 1], [100, 0]);
  const desktopFixedWidth = useTransform(morphProgress, [0, 1], [0, 760]);
  // aberta = largura do bloco do hero (100% - 2×16px, até 1600px)
  const desktopWidthOpen = useMotionTemplate`calc(min(100% - 32px, 1600px) * ${openShare} + ${desktopFixedWidth}px)`;
  const desktopWidthHero = useMotionTemplate`calc(${desktopViewportWidth}vw + ${desktopFixedWidth}px)`;
  const desktopWidth = expandAtTop ? desktopWidthOpen : desktopWidthHero;
  const desktopHeight = useTransform(morphProgress, [0, 1], [expandAtTop ? 84 : 72, 58]);
  const desktopRadius = useTransform(morphProgress, [0, 1], [expandAtTop ? 36 : 0, 999]);
  const desktopPaddingX = useTransform(morphProgress, [0, 1], [expandAtTop ? 32 : 48, 12]);

  const mobileTop = useTransform(morphProgress, [0, 1], [expandAtTop ? 12 : 0, 16]);
  const mobileInset = useTransform(morphProgress, [0, 1], [expandAtTop ? 24 : 0, 32]);
  const mobileWidth = useMotionTemplate`calc(100vw - ${mobileInset}px)`;
  const mobileHeight = useTransform(morphProgress, [0, 1], [expandAtTop ? 72 : 66, 58]);
  const mobileRadius = useTransform(morphProgress, [0, 1], [expandAtTop ? 28 : 0, 999]);
  const mobilePaddingX = useTransform(morphProgress, [0, 1], [20, 16]);

  const heroSurfaceOpacity = useTransform(
    morphProgress,
    [0, 0.8, 1],
    [1, 0.18, 0],
  );
  const compactChromeOpacity = useTransform(
    morphProgress,
    [0, 0.12, 1],
    [0, 0, 1],
  );
  const desktopWordmarkOpacity = useTransform(
    morphProgress,
    [0, 0.62, 0.92],
    [1, 1, 0],
  );
  const desktopWordmarkWidth = useTransform(
    morphProgress,
    [0, 0.62, 1],
    [88, 88, 0],
  );
  const desktopWordmarkMargin = useTransform(
    morphProgress,
    [0, 1],
    [12, 0],
  );

  useEffect(() => {
    const update = () => setTheme(getThemeAtY(DETECT_Y));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Repassa utm/gclid/fbclid ao cadastro, igual aos CTAs da LP —
  // sem isso o botão mais clicado do site perde a atribuição no
  // salto entre domínios. Reescrevemos o href no DOM (sem state)
  // para não forçar re-render nem quebrar o SSR. Depende de menuOpen
  // porque o CTA mobile só monta quando o menu abre.
  useEffect(() => {
    const upgraded = withCampaignParams(SIGNUP_URL);
    if (ctaDesktopRef.current) ctaDesktopRef.current.href = upgraded;
    if (ctaMobileRef.current) ctaMobileRef.current.href = upgraded;
  }, [menuOpen]);

  const s = styles[theme];

  const pillStyle: React.CSSProperties = {
    background: s.bg,
    backdropFilter: "blur(28px) saturate(200%)",
    WebkitBackdropFilter: "blur(28px) saturate(200%)",
    border: `1px solid ${s.border}`,
    boxShadow: s.shadow,
    transition: "background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
  };
  const heroPillStyle: React.CSSProperties = expandAtTop
    ? { background: "transparent" } // o vidro vem da camada glassLayer, que aparece ao recolher
    : { ...pillStyle, border: "none", boxShadow: "none" };
  const glassLayer: React.CSSProperties = {
    background: s.bg,
    backdropFilter: "blur(28px) saturate(200%)",
    WebkitBackdropFilter: "blur(28px) saturate(200%)",
    transition: "background 0.35s ease",
  };

  return (
    <>
      {/* ── Desktop: pill flutuante centrado ── */}
      <motion.header
        className={
          morph
            ? "fixed left-1/2 z-50 hidden w-full -translate-x-1/2 md:block"
            : "fixed top-5 left-1/2 z-50 hidden -translate-x-1/2 md:block"
        }
        style={
          morph
            ? { top: desktopTop, width: desktopWidth }
            : undefined
        }
        initial={{ y: -56, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={cancelClose}
        onMouseLeave={closeSoon}
        onKeyDown={(e) => { if (e.key === "Escape") setDrop(null); }}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDrop(null); }}
      >
        <motion.div
          className={
            morph
              ? "relative flex items-center overflow-hidden"
              : "relative flex items-center overflow-hidden rounded-full px-3 py-2.5"
          }
          style={
            morph
              ? {
                  ...heroPillStyle,
                  height: desktopHeight,
                  borderRadius: desktopRadius,
                  paddingLeft: desktopPaddingX,
                  paddingRight: desktopPaddingX,
                }
              : pillStyle
          }
        >
          {morphFromHero && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[rgba(8,43,59,0.72)]"
              style={{ opacity: heroSurfaceOpacity }}
            />
          )}
          {expandAtTop && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ ...glassLayer, opacity: compactChromeOpacity }}
            />
          )}

          <div className="relative z-10 mx-auto flex w-full max-w-[1380px] items-center justify-between gap-1">
            {/* Logo */}
            <a
              href={logoHref}
              aria-label="Lumia"
              className="mr-1 flex shrink-0 items-center border-r pr-4"
              style={{ borderColor: s.divider }}
            >
              <Image
                src={theme === "dark" ? "/LOGO LUMIA/icon-teal.png" : "/LOGO LUMIA/icon-navy.png"}
                alt=""
                width={36}
                height={36}
                className="rounded-xl object-cover transition-all duration-300"
                style={{ width: 36, height: 36 }}
              />
              {morph && (
                <motion.span
                  className="block overflow-hidden whitespace-nowrap text-[22px] font-semibold lowercase"
                  style={{
                    width: desktopWordmarkWidth,
                    opacity: desktopWordmarkOpacity,
                    marginLeft: desktopWordmarkMargin,
                    color: s.logoText,
                    fontFamily: "var(--font-display)",
                    letterSpacing: "-0.02em",
                  }}
                >
                  lumia
                </motion.span>
              )}
            </a>

            {/* Links */}
            <nav className="flex items-center gap-1" aria-label="Navegação principal">
              {links.map((l) => {
                const aberto = drop?.href === l.href;
                return (
                <a
                  key={l.href}
                  href={l.href}
                  className="relative inline-flex cursor-pointer items-center rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: aberto ? s.logoText : s.linkColor,
                  }}
                  aria-haspopup={l.children ? "true" : undefined}
                  aria-expanded={l.children ? aberto : undefined}
                  onFocus={(e) => openDrop(l, e.currentTarget)}
                  onMouseEnter={(e) => {
                    openDrop(l, e.currentTarget);
                    (e.currentTarget as HTMLElement).style.backgroundColor = s.linkHoverBg;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                  }}
                >
                  {l.label}
                  {l.children && (
                    <svg
                      aria-hidden="true"
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="ml-1 -mr-0.5"
                      style={{
                        transform: aberto ? "rotate(180deg)" : "rotate(0deg)",
                        opacity: aberto ? 1 : 0.6,
                        transition: "transform 300ms cubic-bezier(0.16,1,0.3,1), opacity 300ms cubic-bezier(0.16,1,0.3,1)",
                      }}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  )}
                  {/* sublinhado do item aberto */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-4 right-4 h-[1.5px] origin-left rounded-full bg-[#4CB794]"
                    style={{
                      transform: aberto ? "scaleX(1)" : "scaleX(0)",
                      transition: "transform 300ms cubic-bezier(0.16,1,0.3,1)",
                    }}
                  />
                </a>
                );
              })}
            </nav>

            {/* CTA */}
            <a
              ref={ctaDesktopRef}
              href={SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-local="navbar"
              className="ml-2 cursor-pointer whitespace-nowrap rounded-full px-5 py-2 text-[13px] font-semibold transition-all duration-200"
              style={{
                fontFamily: "var(--font-display)",
                background: "#4CB794",
                color: "#fff",
                boxShadow: "0 2px 12px rgba(76,183,148,0.45)",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#3da882"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#4CB794"; }}
            >
              Começar grátis
            </a>
          </div>
        </motion.div>
        {morph && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 w-full"
            style={{
              height: desktopHeight,
              borderRadius: desktopRadius,
              border: `1px solid ${s.border}`,
              boxShadow: s.shadow,
              opacity: compactChromeOpacity,
            }}
          />
        )}
        {/* Painel do submenu: um só, que desliza entre os itens e muda de
            tamanho em vez de sumir e reaparecer. */}
        <AnimatePresence>
          {dropItem?.children && (
            <motion.div
              key="submenu"
              // o padding-top faz a ponte entre o link e o painel (o hover não cai)
              className="absolute left-0 top-full z-20 -mt-2 pt-4"
              initial={{ opacity: 0, y: -8, x: drop!.left }}
              animate={{ opacity: 1, y: 0, x: drop!.left }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.16, ease: "easeIn" } }}
              transition={{
                opacity: { duration: 0.22, ease: EASE_OUT_EXPO },
                y: { duration: 0.35, ease: EASE_OUT_EXPO },
                x: { type: "spring", stiffness: 420, damping: 38, mass: 0.7 },
              }}
              onMouseEnter={cancelClose}
            >
              <motion.div
                layout
                transition={{ layout: { type: "spring", stiffness: 420, damping: 38, mass: 0.7 } }}
                className="overflow-hidden bg-white p-2 ring-1 ring-[#183A51]/8"
                style={{
                  fontFamily: "var(--font-display)",
                  borderRadius: 22,
                  boxShadow: "0 18px 50px rgba(24,58,81,0.18)",
                }}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.ul
                    key={dropItem.href}
                    layout="position"
                    className="min-w-[250px]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    {dropItem.children.map((c, i) => (
                      <motion.li
                        key={c.href + c.label}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.02 * i, ease: EASE_OUT_EXPO }}
                        className={c.todos ? "mt-1 border-t border-[#183A51]/8 pt-1" : undefined}
                      >
                        <a
                          href={c.href}
                          onClick={() => setDrop(null)}
                          className={`group flex items-center justify-between gap-6 whitespace-nowrap rounded-[14px] px-4 py-2.5 text-[14px] font-medium transition-colors duration-200 hover:bg-[#F3F6F8] ${
                            c.todos ? "text-[#2f8f6f]" : "text-[#183A51]"
                          }`}
                        >
                          {c.label}
                          <svg
                            aria-hidden="true"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="-translate-x-1 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:opacity-100"
                          >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </a>
                      </motion.li>
                    ))}
                  </motion.ul>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── Mobile: pill esticado ── */}
      <motion.header
        className={
          morph
            ? "fixed left-1/2 z-50 w-full -translate-x-1/2 md:hidden"
            : "fixed top-4 left-4 right-4 z-50 md:hidden"
        }
        style={
          morph
            ? { top: mobileTop, width: mobileWidth }
            : undefined
        }
        initial={{ y: -56, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className={
            morph
              ? "relative flex items-center justify-between overflow-hidden"
              : "relative flex items-center justify-between overflow-hidden rounded-full px-4 py-3"
          }
          style={
            morph
              ? {
                  ...heroPillStyle,
                  height: mobileHeight,
                  borderRadius: mobileRadius,
                  paddingLeft: mobilePaddingX,
                  paddingRight: mobilePaddingX,
                }
              : pillStyle
          }
        >
          {morphFromHero && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[rgba(8,43,59,0.72)]"
              style={{ opacity: heroSurfaceOpacity }}
            />
          )}
          {expandAtTop && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ ...glassLayer, opacity: compactChromeOpacity }}
            />
          )}

          <div className="relative z-10 flex w-full items-center justify-between">
            <a href={logoHref} className="flex shrink-0 items-center">
              <Image
                src={theme === "dark" ? "/LOGO LUMIA/icon-teal.png" : "/LOGO LUMIA/icon-navy.png"}
                alt="Lumia"
                width={34}
                height={34}
                className="rounded-xl object-cover transition-all duration-300"
                style={{ width: 34, height: 34 }}
              />
            </a>

            {/* Wordmark "lumia" centralizado */}
            <a
              href={logoHref}
              aria-label="Lumia"
              className="text-[22px] font-semibold lowercase transition-colors duration-300"
              style={{
                fontFamily: "var(--font-display)",
                color: s.logoText,
                letterSpacing: "-0.01em",
              }}
            >
              lumia
            </a>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex cursor-pointer flex-col gap-[5px] p-1.5"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
            >
              {[
                menuOpen ? "rotate(45deg) translateY(6.5px)" : "none",
                undefined,
                menuOpen ? "rotate(-45deg) translateY(-6.5px)" : "none",
              ].map((transform, i) =>
                i === 1 ? (
                  <span
                    key={i}
                    className="block h-[1.5px] w-5 transition-all duration-200"
                    style={{
                      background: s.logoText,
                      opacity: menuOpen ? 0 : 1,
                    }}
                  />
                ) : (
                  <span
                    key={i}
                    className="block h-[1.5px] w-5 origin-center transition-all duration-200"
                    style={{ background: s.logoText, transform: transform ?? "none" }}
                  />
                )
              )}
            </button>
          </div>
        </motion.div>
        {morph && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 w-full"
            style={{
              height: mobileHeight,
              borderRadius: mobileRadius,
              border: `1px solid ${s.border}`,
              boxShadow: s.shadow,
              opacity: compactChromeOpacity,
            }}
          />
        )}

        {/* Mobile dropdown */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="mt-2 flex max-h-[calc(100dvh-110px)] flex-col overflow-y-auto rounded-2xl"
              style={pillStyle}
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {links
                .flatMap((l) => [{ ...l, sub: false }, ...(l.children ?? []).map((c) => ({ ...c, sub: true }))])
                .map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className={`cursor-pointer border-b font-medium transition-colors last:border-0 ${
                      l.sub ? "py-3 pl-10 pr-6 text-[14px]" : "px-6 py-4 text-[15px]"
                    }`}
                    style={{ fontFamily: "var(--font-display)", color: s.linkColor, borderColor: s.divider }}
                  >
                    {l.label}
                  </a>
                ))}
              <div className="p-4">
                <a
                  ref={ctaMobileRef}
                  href={SIGNUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-local="navbar-mobile"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center text-[14px] font-semibold py-3 rounded-full cursor-pointer"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: "#4CB794",
                    color: "#fff",
                  }}
                >
                  Começar trial gratuito
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
