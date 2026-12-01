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
    <main className="bg-crema pb-24 pt-28 sm:pb-32 sm:pt-36">
      <article className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <Link
            to="/stories"
            className="inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-white px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:bg-espresso hover:text-white"
          >
            <span aria-hidden="true">←</span>
            <span>Back to all stories</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sand px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso">
              {story.issue}
            </span>
            <span className="text-xs font-medium text-ink/55">{story.date}</span>
            <span className="text-ink/30">·</span>
            <span className="text-xs font-medium text-ink/55">{story.readTime}</span>
          </div>

          <SplitHeading
            as="h1"
            immediate
            delay={0.08}
            className="modern-h2 mt-5 text-[clamp(2.2rem,5vw,4.4rem)] text-espresso"
            lines={[story.title]}
          />

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70 sm:text-xl">
            {story.excerpt}
          </p>
        </div>

        {/* Hero Photograph */}
        <div className="mx-auto mt-10 max-w-5xl rounded-3xl bg-white p-3 shadow-elevated">
          <ClipRevealImage
            src={story.image}
            alt={story.alt}
            priority
            className="aspect-[16/9] rounded-2xl"
          />
        </div>

        {/* Long-form Reading Column (max-width 680px) */}
        <div className="mx-auto mt-14 max-w-[680px]">
          <p className="drop-cap text-[17.5px] leading-[1.85] text-ink/85">
            {story.body[0]}
          </p>

          {story.body[1] && (
            <p className="mt-6 text-[17.5px] leading-[1.85] text-ink/80">
              {story.body[1]}
            </p>
          )}

          {/* Modern Pull Quote Card */}
          <blockquote className="my-10 rounded-2xl border border-brass/30 bg-white p-7 text-center shadow-soft sm:p-10">
            <p className="font-serif text-2xl italic leading-relaxed text-espresso sm:text-3xl">
              “{story.pullQuote}”
            </p>
          </blockquote>

          {story.body.slice(2).map((paragraph, idx) => (
            <p key={idx} className="mt-6 text-[17.5px] leading-[1.85] text-ink/80">
              {paragraph}
            </p>
          ))}

          {story.secondaryImage && (
            <figure className="my-12 rounded-2xl bg-white p-3 shadow-soft">
              <ClipRevealImage
                src={story.secondaryImage}
                alt={`Atmosphere from ${story.title}`}
                className="aspect-[16/10] rounded-xl"
              />
              <figcaption className="pt-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-brass">
                Coffeeshop Company® · Craft &amp; Atmosphere
              </figcaption>
            </figure>
          )}
        </div>

        {/* Next Story Card */}
        <div className="mx-auto mt-16 max-w-4xl rounded-2xl border border-espresso/10 bg-white p-7 shadow-soft sm:p-10">
          <span className="modern-eyebrow block">Continue Reading</span>
          <div className="mt-3 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-ink/55">{nextStory.issue}</p>
              <h2 className="modern-h2 mt-1.5 text-2xl text-espresso sm:text-3xl">
                <Link
                  to={`/stories/${nextStory.slug}`}
                  className="transition-colors hover:text-brass"
                >
                  {nextStory.title}
                </Link>
              </h2>
            </div>

            <Link
              to={`/stories/${nextStory.slug}`}
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brass hover:text-espresso"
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
