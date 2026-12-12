import type { ReactElement } from 'react';
import { homepage, projects } from '@/content/content';
import { PixelIcon } from '@/ui';
import { CaseStudyHeader } from '../case-study/CaseStudyHeader';
import { caseStudyNeighbours } from '../case-study/caseStudyNeighbours';
import { CaseStudySidebar } from '../case-study/CaseStudySidebar';
import { CodeSnippet } from '../case-study/CodeSnippet';
import { MoreCaseStudies } from '../case-study/MoreCaseStudies';
import { ResultTiles } from '../case-study/ResultTiles';
import { HomeLayout } from '../components/HomeLayout';
import { PictureFrame } from '../components/PictureFrame';
import { SiteSection } from '../components/SiteSection';
import { SiteFooter } from '../sections/SiteFooter';

export interface CaseStudyPageProps {
  slug: string;
}

/**
 * A project write-up at /projects/<slug>. It reuses the homepage's boxes, headings and footer,
 * so a case study reads as another page of the same site.
 */
export function CaseStudyPage({ slug }: CaseStudyPageProps): ReactElement | null {
  const index = projects.findIndex((candidate) => candidate.slug === slug);
  const project = projects[index];
  const caseStudy = project?.caseStudy;
  // The router only sends slugs that have a case study, so this is a safety net.
  if (!project || !caseStudy) return null;
  const { previous, next } = caseStudyNeighbours(projects, slug);

  return (
    <HomeLayout>
      <CaseStudyHeader project={project} number={index + 1} />
      <div className="flex flex-wrap items-start gap-16">
        <CaseStudySidebar project={project} caseStudy={caseStudy} />
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-16">
          <PictureFrame
            picture={project.screenshot}
            placeholder={{
              description: `${project.name} screenshot placeholder`,
              label: homepage.projects.caseStudyScreenshotLabel,
              icon: <PixelIcon kind="image" size={32} />,
            }}
            width={1280}
            height={720}
            className="aspect-video border-6"
          />
          <SiteSection heading="The problem">
            <p className="m-0">{caseStudy.problem}</p>
          </SiteSection>
          <SiteSection heading="What I built">
            <ul className="m-0 flex flex-col gap-4 pl-20">
              {caseStudy.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </SiteSection>
          <SiteSection heading="Technical highlights">
            <p className="m-0">{caseStudy.highlight}</p>
            <CodeSnippet fileName={caseStudy.snippetFile} code={caseStudy.snippet} />
          </SiteSection>
          <SiteSection heading="Results">
            <ResultTiles results={caseStudy.results} />
          </SiteSection>
          <SiteSection heading="What I learned">
            <p className="m-0">{caseStudy.learned}</p>
          </SiteSection>
          {caseStudy.gallery.length > 0 && (
            <SiteSection heading="Gallery">
              <div className="flex flex-wrap gap-14">
                {caseStudy.gallery.map((image) => (
                  <PictureFrame
                    key={image.caption}
                    picture={
                      image.src === undefined ? undefined : { src: image.src, alt: image.caption }
                    }
                    placeholder={{
                      description: `${image.caption} placeholder`,
                      label: image.caption,
                      icon: <PixelIcon kind="image" size={32} />,
                    }}
                    width={800}
                    height={500}
                    className="aspect-[16/10] flex-[1_1_240px] border-3"
                  />
                ))}
              </div>
            </SiteSection>
          )}
        </div>
      </div>
      <MoreCaseStudies previous={previous} next={next} />
      <SiteFooter />
    </HomeLayout>
  );
}
