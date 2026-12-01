import { Link } from 'react-router-dom';
import { STORIES } from '../data/content';
import { ClipRevealImage, SplitHeading } from '../components/EditorialPrimitives';

export default function StoriesSection() {
  const [lead, ...others] = STORIES;

  return (
    <section className="bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="modern-eyebrow block">05 — Journal</span>
            <SplitHeading
              as="h2"
              className="modern-h2 mt-3 text-[clamp(2.2rem,4.6vw,4rem)] text-espresso"
              lines={[
                <>
                  Stories from the <span className="accent-italic text-roast">counter</span>
                </>,
              ]}
            />
          </div>

          <Link
            to="/stories"
            className="inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-white px-5 py-2.5 text-xs font-semibold text-espresso transition-colors hover:bg-espresso hover:text-white"
          >
            <span>Read all stories</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Lead Wide Story Card */}
        <article className="mt-12 grid items-center gap-8 overflow-hidden rounded-2xl border border-espresso/8 bg-white p-5 shadow-soft sm:p-8 lg:grid-cols-12 lg:gap-10">
          <Link to={`/stories/${lead.slug}`} className="block lg:col-span-7">
            <ClipRevealImage
              src={lead.image}
              alt={lead.alt}
              className="aspect-[16/10] rounded-xl"
            />
          </Link>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso">
                {lead.issue}
              </span>
              <span className="text-xs font-medium text-ink/50">{lead.readTime}</span>
            </div>

            <h3 className="modern-h2 mt-5 text-2xl text-espresso sm:text-3xl">
              <Link to={`/stories/${lead.slug}`} className="transition-colors hover:text-brass">
                {lead.title}
              </Link>
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-ink/70 sm:text-base">
              {lead.excerpt}
            </p>

            <Link
              to={`/stories/${lead.slug}`}
              className="editorial-link mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-espresso hover:text-brass"
            >
              <span>Read full story</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>

        {/* Secondary 2-Column Modern Story Cards */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {others.map((story) => (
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
                <span className="text-xs font-medium text-ink/50">{story.readTime}</span>
              </div>

              <h3 className="modern-h2 mt-4 text-xl text-espresso sm:text-2xl">
                <Link to={`/stories/${story.slug}`} className="transition-colors hover:text-brass">
                  {story.title}
                </Link>
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70 sm:text-[15px]">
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
    </section>
  );
}
