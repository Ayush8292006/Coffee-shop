import { Link, Navigate, useParams } from 'react-router-dom';
import { STORIES } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { ClipRevealImage, SplitHeading } from '../components/EditorialPrimitives';

export default function StoryDetailPage() {
  const { slug } = useParams();
  const storyIndex = STORIES.findIndex((s) => s.slug === slug);
  const story = STORIES[storyIndex];

  usePageMeta(
    story ? `${story.title} — Coffeeshop Company® India` : 'Stories — Coffeeshop Company® India',
    story?.excerpt || 'Stories from the counter at Coffeeshop Company India.'
  );

  if (!story) {
    return <Navigate to="/stories" replace />;
  }

  const nextStory = STORIES[(storyIndex + 1) % STORIES.length];

  return (
    <main className="bg-crema pb-24 pt-32 sm:pb-32 sm:pt-36">
      <article className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Back link + Metadata */}
        <div className="mx-auto max-w-4xl">
          <Link
            to="/stories"
            className="editorial-link text-xs uppercase tracking-[0.18em] text-brass hover:text-espresso"
          >
            <span aria-hidden="true">←</span>
            <span>Back to all stories</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-brass">
            <span>{story.issue}</span>
            <span className="h-[1px] w-6 bg-brass/50" />
            <span>{story.date}</span>
            <span className="h-[1px] w-6 bg-brass/50" />
            <span>{story.readTime}</span>
          </div>

          <SplitHeading
            as="h1"
            immediate
            delay={0.08}
            className="editorial-h2 mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] text-espresso"
            lines={[story.title]}
          />

          <p className="mt-6 max-w-2xl font-serif text-xl font-light italic leading-relaxed text-ink/80 sm:text-2xl">
            {story.excerpt}
          </p>
        </div>

        {/* Hero Photograph */}
        <div className="mx-auto mt-12 max-w-5xl">
          <ClipRevealImage
            src={story.image}
            alt={story.alt}
            priority
            className="aspect-[16/9] rounded-[6px] border border-brass/25"
          />
        </div>

        {/* Long-form Reading Column (max-width 680px) */}
        <div className="mx-auto mt-14 max-w-[680px]">
          <p className="drop-cap text-lg leading-[1.85] text-ink/90">
            {story.body[0]}
          </p>

          {story.body[1] && (
            <p className="mt-7 text-lg leading-[1.85] text-ink/85">
              {story.body[1]}
            </p>
          )}

          {/* Editorial Pull Quote */}
          <blockquote className="my-12 border-y border-brass/35 py-8 text-center">
            <p className="font-serif text-2xl font-light italic leading-relaxed text-espresso sm:text-3xl">
              “{story.pullQuote}”
            </p>
          </blockquote>

          {story.body.slice(2).map((paragraph, idx) => (
            <p key={idx} className="mt-7 text-lg leading-[1.85] text-ink/85">
              {paragraph}
            </p>
          ))}

          {/* Secondary Atmospheric Photograph */}
          {story.secondaryImage && (
            <figure className="my-12">
              <ClipRevealImage
                src={story.secondaryImage}
                alt={`Atmosphere from ${story.title}`}
                className="aspect-[16/10] rounded-[6px] border border-brass/20"
              />
              <figcaption className="mt-3 text-center text-[11px] uppercase tracking-[0.18em] text-brass">
                Coffeeshop Company® · Craft &amp; Atmosphere
              </figcaption>
            </figure>
          )}
        </div>

        {/* Next Story Footer Strip */}
        <div className="mx-auto mt-20 max-w-4xl border-t border-brass/35 pt-10">
          <span className="editorial-label block">Continue Reading</span>
          <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-ink/55">
                {nextStory.issue}
              </p>
              <h2 className="editorial-h2 mt-2 text-2xl text-espresso sm:text-4xl">
                <Link
                  to={`/stories/${nextStory.slug}`}
                  className="transition-colors hover:text-berry"
                >
                  {nextStory.title}
                </Link>
              </h2>
            </div>

            <Link
              to={`/stories/${nextStory.slug}`}
              className="editorial-link flex-shrink-0 text-xs font-medium uppercase tracking-[0.18em] text-espresso hover:text-berry"
            >
              <span>Next story</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
