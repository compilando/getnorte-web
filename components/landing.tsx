import { COPY, type Lang } from "@/lib/i18n";
import { RELEASE } from "@/lib/product";
import { COLS, heroFilm, themeViews, tuiShot, tuiThemeShot } from "@/lib/shots";
import { AssistantExamples } from "./assistant-examples";
import { ComparePreview } from "./compare-preview";
import { FileTransfers } from "./file-transfers";
import { Enlarge, ImageViewer } from "./image-viewer";
import { AgentSteps } from "./agent-steps";
import { AppFrame } from "./app-frame";
import { H2, Heading, MoreLink, Section } from "./blocks";
import { CopyRow, FinalCta } from "./final-cta";
import { Footer } from "./footer";
import { HeroCta } from "./hero-cta";
import { JsonLd, softwareApp, webSite } from "./json-ld";
import { HeroStage } from "./hero-stage";
import { Join } from "./join";
import { Nav } from "./nav";
import { TerminalShot } from "./terminal-screen";
import { guidesFor } from "./topic-page";

export function Landing({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const home = t.paths.home;
  const film = heroFilm(lang);
  const themes = themeViews(lang);
  const transfers = t.transfers.items.map(([scene, title, caption]) => {
    const shot = tuiShot(lang, scene);
    return {
      src: shot?.src ?? null,
      image: shot && (
        <AppFrame title={title}>
          <TerminalShot shot={shot} cols={COLS} label={caption} />
        </AppFrame>
      ),
    };
  });
  const agentScreens = t.agents.steps.map(([scene, title]) => {
    const shot = tuiShot(lang, scene);
    if (!shot) return null;
    const image = <TerminalShot shot={shot} cols={COLS} label={title} />;
    return shot.src ? (
      <Enlarge src={shot.src} title={title} className="block w-full cursor-zoom-in" label={`${t.viewer.enlarge} · ${title}`}>
        {image}
      </Enlarge>
    ) : image;
  });

  return (
    <main className="min-h-screen overflow-x-clip bg-night text-ink">
      <JsonLd data={softwareApp(t.meta.description, lang)} />
      <JsonLd data={webSite(lang)} />
      <Nav t={t.nav} home={home} />

      <ImageViewer labels={t.viewer}>
        <HeroStage
          themes={themes}
          fallback={themes.length ? null : tuiThemeShot(lang, "catppuccin-mocha")}
          cols={COLS}
          film={film}
          labels={t.hero.views}
          enlarge={t.viewer.enlarge}
          filmNote={t.agents.stepsCaption}
          settings={{
            setting: t.themes.setting,
            importTitle: t.themes.importTitle,
            importBody: t.themes.importBody,
            copy: t.cta.copy,
            copied: t.cta.copied,
          }}
        >
          <div className="min-w-0 max-w-2xl">
            <div className="flex items-baseline gap-5">
              <span className="font-mono text-[clamp(64px,7vw,100px)] font-medium leading-none tracking-[-0.08em] text-[color:var(--hero-accent)] transition-colors">
                norte
              </span>
              <a href={RELEASE.latest} className="font-mono text-[13px] text-muted underline decoration-line underline-offset-4 hover:text-ink">
                v{RELEASE.version}
              </a>
            </div>
            <h1 className="mt-5 text-balance text-[clamp(27px,6vw,40px)] font-medium leading-[1.13] tracking-[-0.035em] lg:text-[clamp(29px,2.52vw,37px)]">
              {t.hero.title}
            </h1>
            <div className="mt-4 max-w-xl space-y-2 text-pretty text-[16px] leading-[1.5] text-ink/80 sm:mt-5 sm:space-y-3 xl:text-lg">
              <p>{t.hero.subtitle}</p>
              <p>{t.hero.example}</p>
            </div>
            <div className="mt-5 sm:mt-7">
              <HeroCta t={t.hero} hasDemo={Boolean(film)} />
            </div>
          </div>
        </HeroStage>

        <Section id="core" className="border-t border-line/60">
          <div id="remotes" className="scroll-mt-24">
            <FileTransfers t={t.transfers} screens={transfers} enlarge={t.viewer.enlarge} more={`${t.paths.features}#remotes`} />
          </div>
        </Section>

        <Section id="why" className="border-t border-line/60">
          <Heading title={t.assistant.title} body={t.assistant.body} />
          <AssistantExamples
            t={t.assistant}
            features={t.paths.features}
            captures={{
              invoices: tuiShot(lang, "assistant-invoices")?.src ?? null,
              space: tuiShot(lang, "assistant-space")?.src ?? null,
              zip: tuiShot(lang, "assistant")?.src ?? null,
            }}
          />
        </Section>

        {/* Agents */}
        <Section id="agents" className="border-t border-line/60">
          <Heading eyebrow={t.agents.eyebrow} title={t.agents.title} body={t.agents.body} />

          <div className="rise mt-8">
            <AgentSteps
              steps={t.agents.steps.map(([, title, body, frame]) => ({ title, body, frame }))}
              screens={agentScreens}
              caption={t.agents.stepsCaption}
            />
          </div>

          <details className="mt-6 max-w-3xl">
            <summary className="cursor-pointer text-sm text-muted hover:text-ink">{t.agents.hookup}</summary>
            <div className="mt-3 rounded-lg border border-line bg-surface">
              <CopyRow label="Claude Code" command={t.agents.hookupCommand} t={t.cta} />
            </div>
          </details>
        </Section>

        <Section id="compare" className="border-t border-line/60">
          <H2>{t.compare.title}</H2>
          <ComparePreview t={t.compare} lang={lang} />
          <div className="mt-7">
            <MoreLink href={t.paths.compare}>{t.compare.more}</MoreLink>
          </div>
        </Section>
      </ImageViewer>

      <Join t={t.join} contributing={t.open.contributing} />

      <FinalCta t={t.cta} />
      <Footer t={t.footer} home={home} guides={guidesFor(lang)} />
    </main>
  );
}
