import type { ReactElement } from 'react';
import { homepage } from '@/content/content';
import { HomeLayout } from '../components/HomeLayout';
import { Marquee } from '../components/Marquee';
import { AboutSection } from '../sections/AboutSection';
import { CoolLinksSection } from '../sections/CoolLinksSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { GuestbookSection } from '../sections/GuestbookSection';
import { Masthead } from '../sections/Masthead';
import { NavigateBox } from '../sections/NavigateBox';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SiteFooter } from '../sections/SiteFooter';
import { SkillsSection } from '../sections/SkillsSection';
import { StatusBox } from '../sections/StatusBox';

/** Omer's GeoCities homepage, shown in StarSurfer at `/`. */
export function HomePage(): ReactElement {
  return (
    <HomeLayout>
      <Marquee items={homepage.marquee} />
      <Masthead />
      <div className="flex flex-wrap items-start gap-16">
        <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-16">
          <NavigateBox />
          <StatusBox />
        </div>
        {/* The design's <main>: a div here, since the desktop already owns the page's main. */}
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-16">
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <GuestbookSection />
          <CoolLinksSection />
        </div>
      </div>
      <SiteFooter />
    </HomeLayout>
  );
}
