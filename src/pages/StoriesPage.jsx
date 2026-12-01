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
    <main className="bg-crema pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="pb-10">
          <span className="modern-eyebrow block">The Coffeehouse Journal</span>
          <SplitHeading
            as="h1"
            immediate
            delay={0.08}
            className="modern-display mt-3 text-[clamp(2.8rem,6.8vw,6rem)] text-espresso"
            lines={[
              <>
                Stories from the <span className="accent-italic text-brass">counter.</span>
              </>,
            ]}
          />
        </div>

        {/* Featured Story Card */}
        <article className="grid items-center gap-8 overflow-hidden rounded-3xl border border-espresso/8 bg-white p-5 shadow-elevated sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          <Link to={`/stories/${featured.slug}`} className="block lg:col-span-7">
            <ClipRevealImage
              src={featured.image}
              alt={featured.alt}
              priority
              className="aspect-[16/10] rounded-2xl"
            />
          </Link>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-espresso px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brass">
                Featured Story
              </span>
              <span className="text-xs font-medium text-ink/55">{featured.readTime}</span>
            </div>

            <h2 className="modern-h2 mt-5 text-2xl text-espresso sm:text-4xl">
              <Link to={`/stories/${featured.slug}`} className="transition-colors hover:text-brass">
                {featured.title}
              </Link>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-ink/70">
              {featured.excerpt}
            </p>

            <blockquote className="mt-6 rounded-xl bg-crema p-5 font-serif text-xl italic text-roast">
              “{featured.pullQuote}”
            </blockquote>

            <Link
              to={`/stories/${featured.slug}`}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brass hover:text-espresso"
            >
              <span>Read full story</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>

        {/* Remaining Stories */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {rest.map((story) => (
            <article
              key={story.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-espresso/8 bg-white p-5 shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:p-7"
            >
              <Link to={`/stories/${story.slug}`} className="block">
                <ClipRevealImage
                  src={story.image}
                  alt={story.alt}
                  className="aspect-[16/10] rounded-xl"
                />
              </Link>

              <div className="mt-6 flex items-center gap-3">
                <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso">
                  {story.issue}
                </span>
                <span className="text-xs font-medium text-ink/55">{story.date}</span>
              </div>

              <h2 className="modern-h2 mt-4 text-2xl text-espresso sm:text-3xl">
                <Link to={`/stories/${story.slug}`} className="transition-colors hover:text-brass">
                  {story.title}
                </Link>
              </h2>

              <p className="mt-3 flex-1 text-base leading-relaxed text-ink/70">
                {story.excerpt}
              </p>

              <Link
                to={`/stories/${story.slug}`}
                className="editorial-link mt-6 w-fit text-xs font-semibold uppercase tracking-[0.16em] text-espresso hover:text-brass"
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
