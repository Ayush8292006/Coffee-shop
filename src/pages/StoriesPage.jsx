import { Link } from 'react-router-dom';
import { STORIES } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { ClipRevealImage, SplitHeading } from '../components/EditorialPrimitives';

export default function StoriesPage() {
  usePageMeta(
    'Stories — Coffeeshop Company® India | Journal from the Counter',
    'Read stories of cacao origins, our ME-moment philosophy, and memorable guest moments from Coffeeshop Company coffeehouses.'
  );

  const [featured, ...rest] = STORIES;

  return (
    <main className="bg-crema pb-24 pt-32 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Masthead */}
        <div className="border-b border-brass/30 pb-12">
          <div className="flex items-center justify-between">
            <span className="editorial-label">The Coffeehouse Journal</span>
            <span className="hidden text-xs uppercase tracking-[0.2em] text-ink/55 sm:inline">
              Vienna · Parndorf · India
            </span>
          </div>
          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            className="editorial-display mt-4 text-[clamp(3rem,8vw,7.4rem)] text-espresso"
            lines={[
              <>
                Stories from the <em className="editorial-italic">counter.</em>
              </>,
            ]}
          />
        </div>

        {/* Featured Story Spread */}
        <article className="grid items-center gap-10 border-b border-brass/30 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <Link to={`/stories/${featured.slug}`} className="block lg:col-span-7">
            <ClipRevealImage
              src={featured.image}
              alt={featured.alt}
              priority
              className="aspect-[16/10] rounded-[6px] border border-brass/25"
            />
          </Link>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-brass">
              <span>Featured Essay</span>
              <span className="h-[1px] w-6 bg-brass/50" />
              <span>{featured.readTime}</span>
            </div>

            <h2 className="editorial-h2 mt-5 text-[clamp(2rem,3.6vw,3.3rem)] text-espresso">
              <Link
                to={`/stories/${featured.slug}`}
                className="transition-colors hover:text-berry"
              >
                {featured.title}
              </Link>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-ink/80">
              {featured.excerpt}
            </p>

            <blockquote className="mt-6 border-l border-brass pl-5 font-serif text-lg italic text-roast">
              “{featured.pullQuote}”
            </blockquote>

            <Link
              to={`/stories/${featured.slug}`}
              className="editorial-link mt-8 text-xs font-medium uppercase tracking-[0.18em] text-espresso hover:text-berry"
            >
              <span>Read full story</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>

        {/* Remaining Stories — Magazine Two-Column Editorial Spread */}
        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {rest.map((story) => (
            <article key={story.slug} className="flex flex-col">
              <Link to={`/stories/${story.slug}`} className="block">
                <ClipRevealImage
                  src={story.image}
                  alt={story.alt}
                  className="aspect-[16/10] rounded-[6px] border border-brass/20"
                />
              </Link>

              <div className="mt-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-brass">
                <span>{story.issue}</span>
                <span className="h-[1px] w-5 bg-brass/50" />
                <span>{story.date}</span>
              </div>

              <h2 className="editorial-h2 mt-4 text-[clamp(1.75rem,3vw,2.6rem)] text-espresso">
                <Link
                  to={`/stories/${story.slug}`}
                  className="transition-colors hover:text-berry"
                >
                  {story.title}
                </Link>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-ink/75">
                {story.excerpt}
              </p>

              <Link
                to={`/stories/${story.slug}`}
                className="editorial-link mt-6 w-fit text-xs font-medium uppercase tracking-[0.18em] text-espresso hover:text-berry"
              >
                <span>Read story</span>
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
