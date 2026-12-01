import { Link } from 'react-router-dom';
import { STORIES } from '../data/content';
import { ClipRevealImage, SplitHeading } from '../components/EditorialPrimitives';

export default function StoriesSection() {
  return (
    <section className="border-t border-brass/25 bg-milk py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-brass/30 pb-10 sm:flex-row sm:items-end">
          <div>
            <span className="editorial-label block">05 — Journal</span>
            <SplitHeading
              as="h2"
              className="editorial-h2 mt-3 text-[clamp(2.5rem,5.4vw,4.8rem)] text-espresso"
              lines={[
                <>
                  Stories from the <em className="editorial-italic">counter</em>
                </>,
              ]}
            />
          </div>

          <Link
            to="/stories"
            className="editorial-link text-xs font-medium uppercase tracking-[0.18em] text-espresso hover:text-berry"
          >
            <span>Read all stories</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Alternating Editorial Story Rows (NOT cards) */}
        <div className="divide-y divide-brass/25">
          {STORIES.map((story, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={story.slug}
                className="grid items-center gap-8 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20"
              >
                {/* Image Column */}
                <Link
                  to={`/stories/${story.slug}`}
                  className={[
                    'block lg:col-span-6',
                    isReversed ? 'lg:order-2' : 'lg:order-1',
                  ].join(' ')}
                >
                  <ClipRevealImage
                    src={story.image}
                    alt={story.alt}
                    className="aspect-[16/10] rounded-[4px] border border-brass/20"
                  />
                </Link>

                {/* Copy Column */}
                <div
                  className={[
                    'lg:col-span-6',
                    isReversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6',
                  ].join(' ')}
                >
                  <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-brass">
                    <span>{story.issue}</span>
                    <span className="h-[1px] w-6 bg-brass/50" aria-hidden="true" />
                    <span>{story.readTime}</span>
                  </div>

                  <h3 className="editorial-h2 mt-5 text-[clamp(1.75rem,3vw,2.8rem)] text-espresso">
                    <Link
                      to={`/stories/${story.slug}`}
                      className="transition-colors duration-300 hover:text-berry"
                    >
                      {story.title}
                    </Link>
                  </h3>

                  <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/75">
                    {story.excerpt}
                  </p>

                  <Link
                    to={`/stories/${story.slug}`}
                    className="editorial-link mt-7 text-xs font-medium uppercase tracking-[0.18em] text-espresso hover:text-berry"
                  >
                    <span>Read story</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
