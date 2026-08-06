import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  HiShieldCheck, 
  HiVideoCamera, 
  HiArrowUpTray, 
  HiPresentationChartBar,
  HiPaintBrush,
  HiSwatch,
  HiChevronRight, 
  HiCpuChip,
  HiSignal,
  HiClock,
  HiBuildingLibrary
} from 'react-icons/hi2';
import { BiPulse } from 'react-icons/bi';

const colorThemes = [
  {
    id: 'gov-navy',
    name: 'Government Navy',
    description: 'Trusted, formal, and closest to a public-sector portal.',
    recommendation: true,
    background: '#F3F7FB',
    surface: '#FFFFFF',
    surfaceAlt: '#EAF1F8',
    text: '#102235',
    muted: '#516274',
    border: '#C8D5E2',
    accent: '#0F4C81',
    accentSoft: 'rgba(15, 76, 129, 0.14)',
    accentStrong: '#0B365C',
  },
  {
    id: 'civic-blue',
    name: 'Civic Blue',
    description: 'Clean and modern with a lighter government-service feel.',
    background: '#F5F8FC',
    surface: '#FFFFFF',
    surfaceAlt: '#E8EFF8',
    text: '#122033',
    muted: '#5B6B7E',
    border: '#D1DDEB',
    accent: '#1D5FA7',
    accentSoft: 'rgba(29, 95, 167, 0.14)',
    accentStrong: '#143E6A',
  },
  {
    id: 'forest-admin',
    name: 'Forest Admin',
    description: 'A calm civic palette with a service-oriented tone.',
    background: '#F4F8F6',
    surface: '#FFFFFF',
    surfaceAlt: '#E6F1EB',
    text: '#14261D',
    muted: '#53685D',
    border: '#CCDDD3',
    accent: '#1F6F5B',
    accentSoft: 'rgba(31, 111, 91, 0.14)',
    accentStrong: '#184E40',
  },
  {
    id: 'maroon-archive',
    name: 'Maroon Archive',
    description: 'Formal and stately with a heritage-style government feel.',
    background: '#FCF7F7',
    surface: '#FFFFFF',
    surfaceAlt: '#F3E8EA',
    text: '#2A1720',
    muted: '#6B4B57',
    border: '#E6C8CF',
    accent: '#7A1F3D',
    accentSoft: 'rgba(122, 31, 61, 0.14)',
    accentStrong: '#55132A',
  },
];

const fontFamilies = [
  { id: 'public-sans', name: 'Public Sans', value: '"Segoe UI", Arial, sans-serif' },
  { id: 'formal-serif', name: 'Formal Serif', value: 'Georgia, "Times New Roman", serif' },
  { id: 'readable-sans', name: 'Readable Sans', value: 'Arial, "Segoe UI", sans-serif' },
  { id: 'technical-mono', name: 'Technical Mono', value: '"Consolas", "Courier New", monospace' },
];

const fontStyles = [
  { id: 'regular', name: 'Regular', className: 'normal', weight: 500, letterSpacing: '0.01em' },
  { id: 'formal', name: 'Formal', className: 'normal', weight: 700, letterSpacing: '0.03em' },
  { id: 'italic', name: 'Italic Accent', className: 'italic', weight: 600, letterSpacing: '0.01em' },
  { id: 'spaced', name: 'Spaced', className: 'normal', weight: 700, letterSpacing: '0.12em' },
];

const fontSizes = [
  { id: 'sm', name: 'Small', value: 15 },
  { id: 'md', name: 'Standard', value: 17 },
  { id: 'lg', name: 'Large', value: 19 },
];

const LandingPage = () => {
  const [selectedThemeId, setSelectedThemeId] = useState('gov-navy');
  const [selectedFontId, setSelectedFontId] = useState('public-sans');
  const [selectedStyleId, setSelectedStyleId] = useState('regular');
  const [selectedFontSize, setSelectedFontSize] = useState('md');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('roadguardian-theme');
    const savedFont = window.localStorage.getItem('roadguardian-font');
    const savedStyle = window.localStorage.getItem('roadguardian-font-style');
    const savedSize = window.localStorage.getItem('roadguardian-font-size');

    if (savedTheme && colorThemes.some((theme) => theme.id === savedTheme)) {
      setSelectedThemeId(savedTheme);
    }
    if (savedFont && fontFamilies.some((font) => font.id === savedFont)) {
      setSelectedFontId(savedFont);
    }
    if (savedStyle && fontStyles.some((style) => style.id === savedStyle)) {
      setSelectedStyleId(savedStyle);
    }
    if (savedSize && fontSizes.some((size) => size.id === savedSize)) {
      setSelectedFontSize(savedSize);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('roadguardian-theme', selectedThemeId);
    window.localStorage.setItem('roadguardian-font', selectedFontId);
    window.localStorage.setItem('roadguardian-font-style', selectedStyleId);
    window.localStorage.setItem('roadguardian-font-size', selectedFontSize);
  }, [selectedThemeId, selectedFontId, selectedStyleId, selectedFontSize]);

  const selectedTheme = useMemo(
    () => colorThemes.find((theme) => theme.id === selectedThemeId) ?? colorThemes[0],
    [selectedThemeId]
  );
  const selectedFont = useMemo(
    () => fontFamilies.find((font) => font.id === selectedFontId) ?? fontFamilies[0],
    [selectedFontId]
  );
  const selectedStyle = useMemo(
    () => fontStyles.find((style) => style.id === selectedStyleId) ?? fontStyles[0],
    [selectedStyleId]
  );
  const selectedSize = useMemo(
    () => fontSizes.find((size) => size.id === selectedFontSize) ?? fontSizes[1],
    [selectedFontSize]
  );

  const pageStyle = {
    backgroundColor: selectedTheme.background,
    color: selectedTheme.text,
    fontFamily: selectedFont.value,
    fontSize: `${selectedSize.value}px`,
    '--landing-surface': selectedTheme.surface,
    '--landing-surface-alt': selectedTheme.surfaceAlt,
    '--landing-text': selectedTheme.text,
    '--landing-muted': selectedTheme.muted,
    '--landing-border': selectedTheme.border,
    '--landing-accent': selectedTheme.accent,
    '--landing-accent-soft': selectedTheme.accentSoft,
    '--landing-accent-strong': selectedTheme.accentStrong,
  };

  const titleStyle = {
    fontFamily: selectedFont.value,
    fontStyle: selectedStyle.className === 'italic' ? 'italic' : 'normal',
    fontWeight: selectedStyle.weight,
    letterSpacing: selectedStyle.letterSpacing,
  };

  const subtitleStyle = {
    fontFamily: selectedFont.value,
    fontStyle: selectedStyle.className === 'italic' ? 'italic' : 'normal',
    letterSpacing: selectedStyle.letterSpacing,
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col justify-between selection:bg-[color:var(--landing-accent)] selection:text-white"
      style={pageStyle}
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.82),_transparent_36%),radial-gradient(circle_at_top_right,_rgba(15,76,129,0.10),_transparent_30%),radial-gradient(circle_at_bottom,_rgba(31,111,91,0.08),_transparent_28%)]" />
      <div className="absolute inset-0 pointer-events-none opacity-50 bg-[linear-gradient(to_right,rgba(16,34,53,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,34,53,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="absolute top-24 left-1/3 w-[34rem] h-[34rem] rounded-full blur-[160px] bg-[color:var(--landing-accent-soft)] pointer-events-none" />

      <header className="relative z-20 px-5 lg:px-10 py-4 border-b border-[color:var(--landing-border)] bg-[color:var(--landing-surface)]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[color:var(--landing-accent-soft)] border border-[color:var(--landing-border)] flex items-center justify-center text-[color:var(--landing-accent)] shadow-sm">
            <HiBuildingLibrary className="w-6 h-6" />
          </div>
          <div>
            <span className="font-semibold text-lg sm:text-xl tracking-tight text-[color:var(--landing-text)]" style={titleStyle}>
              RoadGuardian <span className="text-[color:var(--landing-accent)]">AI</span>
            </span>
            <p className="text-xs sm:text-sm text-[color:var(--landing-muted)] mt-0.5">
              Public safety and highway operations for civil teams
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap justify-end">
          <div className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full bg-[color:var(--landing-surface-alt)] border border-[color:var(--landing-border)] text-[color:var(--landing-muted)] text-xs font-medium">
            <BiPulse className="w-4 h-4 text-[color:var(--landing-accent)]" />
            <span>24/7 PUBLIC SAFETY READY</span>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[color:var(--landing-accent)] text-white border border-transparent hover:brightness-105 transition-all duration-300 shadow-sm"
          >
            Open Dashboard
            <HiChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex-1 px-5 lg:px-10 py-8 lg:py-10">
        <div className="max-w-7xl mx-auto grid gap-8 xl:grid-cols-[1.15fr_0.85fr] items-start">
          <section className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[color:var(--landing-surface)] border border-[color:var(--landing-border)] shadow-sm"
            >
              <HiCpuChip className="w-4 h-4 text-[color:var(--landing-accent)]" />
              <span className="text-sm text-[color:var(--landing-muted)]" style={subtitleStyle}>
                A calmer, public-sector-style front door for highway operations
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="max-w-3xl"
            >
              <h1
                className="text-4xl sm:text-5xl xl:text-6xl leading-tight tracking-tight"
                style={titleStyle}
              >
                Humanized highway incident intelligence for public teams.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-8 text-[color:var(--landing-muted)] max-w-2xl">
                This home page is tuned to feel more like a government service portal: clear labels, softer colors, and readable typography for operators, supervisors, and administrators.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid gap-4 sm:grid-cols-3"
            >
              {[
                { label: '24/7 monitoring', value: 'Always on', icon: HiSignal },
                { label: 'Public safety focus', value: 'Clear actions', icon: HiShieldCheck },
                { label: 'Audit ready', value: 'Traceable', icon: HiClock },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[color:var(--landing-border)] bg-[color:var(--landing-surface)] p-4 shadow-sm"
                >
                  <item.icon className="w-5 h-5 text-[color:var(--landing-accent)]" />
                  <p className="mt-5 text-sm text-[color:var(--landing-muted)]">{item.label}</p>
                  <p className="mt-1 text-xl font-semibold text-[color:var(--landing-text)]" style={subtitleStyle}>
                    {item.value}
                  </p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <div className="rounded-3xl border border-[color:var(--landing-border)] bg-[color:var(--landing-surface)] p-6 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-[color:var(--landing-accent-soft)] blur-2xl" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-[color:var(--landing-accent-soft)] border border-[color:var(--landing-border)] flex items-center justify-center text-[color:var(--landing-accent)]">
                    <HiVideoCamera className="w-7 h-7" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold" style={titleStyle}>
                    Live monitoring
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--landing-muted)]">
                    Monitor highway CCTV in real time with a simpler, human-friendly interface that keeps operators focused on what matters.
                  </p>
                  <Link
                    to="/dashboard/live"
                    className="mt-6 inline-flex items-center justify-between gap-3 w-full px-4 py-3 rounded-2xl bg-[color:var(--landing-accent)] text-white hover:brightness-105 transition-all"
                  >
                    <span>Start monitoring</span>
                    <HiChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-[color:var(--landing-border)] bg-[color:var(--landing-surface)] p-6 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-[color:var(--landing-accent-soft)] blur-2xl" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-[color:var(--landing-accent-soft)] border border-[color:var(--landing-border)] flex items-center justify-center text-[color:var(--landing-accent)]">
                    <HiArrowUpTray className="w-7 h-7" />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold" style={titleStyle}>
                    Offline analysis
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--landing-muted)]">
                    Upload images or videos for review, validation, and reporting without the heavy command-center styling.
                  </p>
                  <Link
                    to="/dashboard/offline"
                    className="mt-6 inline-flex items-center justify-between gap-3 w-full px-4 py-3 rounded-2xl bg-[color:var(--landing-surface-alt)] border border-[color:var(--landing-border)] text-[color:var(--landing-text)] hover:bg-white transition-all"
                  >
                    <span>Analyze media</span>
                    <HiChevronRight className="w-4 h-4 text-[color:var(--landing-accent)]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-[2rem] border border-[color:var(--landing-border)] bg-[color:var(--landing-surface)]/95 p-6 shadow-lg backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[color:var(--landing-accent-soft)] border border-[color:var(--landing-border)] flex items-center justify-center text-[color:var(--landing-accent)]">
                <HiPaintBrush className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold" style={titleStyle}>
                  Appearance options
                </h2>
                <p className="text-sm text-[color:var(--landing-muted)]">Choose a look that feels closer to a government website.</p>
              </div>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--landing-text)]">
                  <HiSwatch className="w-4 h-4 text-[color:var(--landing-accent)]" />
                  Color theme
                </div>
                <div className="mt-3 grid gap-3">
                  {colorThemes.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setSelectedThemeId(theme.id)}
                      className={`w-full rounded-2xl border p-3 text-left transition-all ${
                        selectedThemeId === theme.id
                          ? 'border-[color:var(--landing-accent)] ring-2 ring-[color:var(--landing-accent-soft)]'
                          : 'border-[color:var(--landing-border)] hover:border-[color:var(--landing-accent)]/50'
                      }`}
                      style={{ backgroundColor: theme.surface }}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-1 h-4 w-4 rounded-full border"
                          style={{ backgroundColor: theme.accent, borderColor: theme.border }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm text-[color:var(--landing-text)]">{theme.name}</span>
                            {theme.recommendation ? (
                              <span className="text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 rounded-full bg-[color:var(--landing-accent-soft)] text-[color:var(--landing-accent)]">
                                Recommended
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 text-xs leading-5 text-[color:var(--landing-muted)]">{theme.description}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--landing-text)]">
                  <HiSignal className="w-4 h-4 text-[color:var(--landing-accent)]" />
                  Font size
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {fontSizes.map((size) => (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedFontSize(size.id)}
                      className={`rounded-xl border px-3 py-2 text-sm font-medium transition-all ${
                        selectedFontSize === size.id
                          ? 'border-[color:var(--landing-accent)] bg-[color:var(--landing-accent)] text-white'
                          : 'border-[color:var(--landing-border)] text-[color:var(--landing-text)] hover:border-[color:var(--landing-accent)]/50'
                      }`}
                    >
                      {size.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--landing-text)]">
                  <HiPresentationChartBar className="w-4 h-4 text-[color:var(--landing-accent)]" />
                  Font type
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {fontFamilies.map((font) => (
                    <button
                      key={font.id}
                      type="button"
                      onClick={() => setSelectedFontId(font.id)}
                      className={`rounded-full border px-3 py-2 text-sm transition-all ${
                        selectedFontId === font.id
                          ? 'border-[color:var(--landing-accent)] bg-[color:var(--landing-accent-soft)] text-[color:var(--landing-accent-strong)]'
                          : 'border-[color:var(--landing-border)] text-[color:var(--landing-text)] hover:border-[color:var(--landing-accent)]/50'
                      }`}
                      style={{ fontFamily: font.value }}
                    >
                      {font.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--landing-text)]">
                  <HiShieldCheck className="w-4 h-4 text-[color:var(--landing-accent)]" />
                  Font style
                </div>
                <div className="mt-3 grid gap-2">
                  {fontStyles.map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setSelectedStyleId(style.id)}
                      className={`rounded-2xl border px-4 py-2 text-left text-sm transition-all ${
                        selectedStyleId === style.id
                          ? 'border-[color:var(--landing-accent)] bg-[color:var(--landing-accent-soft)] text-[color:var(--landing-accent-strong)]'
                          : 'border-[color:var(--landing-border)] text-[color:var(--landing-text)] hover:border-[color:var(--landing-accent)]/50'
                      }`}
                      style={{ fontStyle: style.className === 'italic' ? 'italic' : 'normal', letterSpacing: style.letterSpacing, fontWeight: style.weight }}
                    >
                      {style.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[color:var(--landing-border)] bg-[color:var(--landing-surface-alt)] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--landing-muted)]">Government-style suggestion</p>
                <p className="mt-2 text-sm leading-6 text-[color:var(--landing-text)]">
                  Use <strong>{selectedTheme.name}</strong> with <strong>{selectedFont.name}</strong> for a balanced, official look. This combination feels closest to a government website because it keeps the page calm, readable, and trustworthy.
                </p>
              </div>

              <div className="rounded-2xl border border-[color:var(--landing-border)] bg-[color:var(--landing-surface)] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--landing-muted)]">Live preview</p>
                <div className="mt-3 rounded-2xl border border-[color:var(--landing-border)] p-4" style={{ backgroundColor: selectedTheme.surfaceAlt }}>
                  <p className="text-sm text-[color:var(--landing-muted)]">Font size: {selectedSize.name}</p>
                  <p className="mt-2 text-xl leading-8 text-[color:var(--landing-text)]" style={titleStyle}>
                    Public service design that feels clear and human.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[color:var(--landing-muted)]" style={subtitleStyle}>
                    Strong contrast, calm tones, and simple controls help the interface feel closer to a government portal.
                  </p>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </main>

      <footer className="relative z-10 px-5 lg:px-10 py-4 border-t border-[color:var(--landing-border)] bg-[color:var(--landing-surface)]/80 backdrop-blur-md text-xs text-[color:var(--landing-muted)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div>RoadGuardian AI public front door</div>
          <div className="hidden sm:block">Government-friendly palette: navy, civic blue, forest, and maroon</div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
