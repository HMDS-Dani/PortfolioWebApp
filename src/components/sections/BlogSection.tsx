'use client';

import { motion, type Variants } from 'framer-motion';
import Section from '@/components/ui/Section';
import FadeUp from '@/components/ui/FadeUp';
import { staggerContainer, viewport } from '@/lib/animations';
import { useTouchFlip } from '@/lib/useTouchFlip';
import type { BlogPost, BlogSection as BlogSectionData } from '@/types';
import { FiArrowUpRight, FiClock, FiRotateCw } from 'react-icons/fi';

interface BlogSectionProps {
  blogs: BlogPost[];
  section: BlogSectionData | null;
}

const EXCERPT_PREVIEW_MAX = 90;
const ACCENT_COUNT = 4;

const blogStaggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function sortBlogs(blogs: BlogPost[]) {
  return [...blogs].sort((a, b) => {
    const orderA = a.order > 0 ? a.order : Number.MAX_SAFE_INTEGER;
    const orderB = b.order > 0 ? b.order : Number.MAX_SAFE_INTEGER;
    if (orderA !== orderB) return orderA - orderB;
    return a.title.localeCompare(b.title);
  });
}

function isLongExcerpt(excerpt: string) {
  return excerpt.trim().length > EXCERPT_PREVIEW_MAX;
}

export default function BlogSection({ blogs, section }: BlogSectionProps) {
  const { flippedId, animatingId, toggleFlip, handleFlipTransitionEnd } = useTouchFlip();

  if (blogs.length === 0) return null;

  const sorted = sortBlogs(blogs);
  const sectionTag = section?.sectionTag?.trim() || '// BLOG';
  const mainTitle = section?.mainTitle?.trim() || 'Writing & Thinking';
  const subTitle =
    section?.subTitle?.trim() ||
    'Thoughts on AI engineering, ML systems, and building products.';

  return (
    <Section id="blog" alt className="blog-section">
      <div className="blog-header">
        <FadeUp>
          <p className="blog-tag">{sectionTag}</p>
          <h2 className="blog-title">{mainTitle}</h2>
          {subTitle && <p className="blog-subtitle">{subTitle}</p>}
        </FadeUp>
      </div>

      <motion.div
        className="blog-grid"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
      >
        {sorted.map((post, index) => {
          const accent = index % ACCENT_COUNT;
          const readTime =
            post.readTimeMinutes > 0 ? `${post.readTimeMinutes} min read` : 'Quick read';
          const excerpt = post.excerpt.trim();
          const flippable = isLongExcerpt(excerpt);
          const isFlipped = flippedId === post.id;
          const isAnimating = animatingId === post.id;

          return (
            <motion.div key={post.id} variants={blogStaggerItem} className="blog-grid__item">
              <BlogCard
                post={post}
                accent={accent}
                readTime={readTime}
                excerpt={excerpt}
                flippable={flippable}
                isFlipped={isFlipped}
                isAnimating={isAnimating}
                onToggleFlip={() => toggleFlip(post.id)}
                onFlipTransitionEnd={(event) => handleFlipTransitionEnd(post.id, event)}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}

interface BlogCardProps {
  post: BlogPost;
  accent: number;
  readTime: string;
  excerpt: string;
  flippable: boolean;
  isFlipped: boolean;
  isAnimating: boolean;
  onToggleFlip: () => void;
  onFlipTransitionEnd: (event: React.TransitionEvent<HTMLDivElement>) => void;
}

function BlogCard({
  post,
  accent,
  readTime,
  excerpt,
  flippable,
  isFlipped,
  isAnimating,
  onToggleFlip,
  onFlipTransitionEnd,
}: BlogCardProps) {
  const href = post.url.trim();
  const wrapClass = [
    'blog-card-wrap',
    `blog-card-wrap--accent-${accent}`,
    flippable ? 'blog-card-wrap--flippable' : '',
    isFlipped ? 'blog-card-wrap--flipped' : '',
    isAnimating ? 'blog-card-wrap--animating' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const cardProps = flippable
    ? {
        onClick: onToggleFlip,
        onKeyDown: (event: React.KeyboardEvent) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onToggleFlip();
          }
        },
        role: 'button' as const,
        tabIndex: 0,
        'aria-pressed': isFlipped,
        'aria-label': `${post.title}. Tap to read full summary.`,
      }
    : {};

  return (
    <div className={wrapClass} {...cardProps}>
      <div className="blog-card-flip" onTransitionEnd={onFlipTransitionEnd}>
        <article className="blog-card blog-card--front">
          <div className="blog-card__shine" aria-hidden />
          <div className="blog-card__body">
            <BlogCardTop post={post} href={href} />
            <h3 className="blog-card__title">{post.title}</h3>
            {excerpt && (
              <p
                className={`blog-card__excerpt blog-card__excerpt--preview${
                  flippable ? ' blog-card__excerpt--preview-short' : ''
                }`}
              >
                {excerpt}
              </p>
            )}
          </div>
          <div className="blog-card__footer">
            <BlogCardMeta post={post} readTime={readTime} />
            {flippable && (
              <p className="blog-card__hint">
                <FiRotateCw size={11} aria-hidden />
                <span className="blog-card__hint-desktop">Hover for details</span>
                <span className="blog-card__hint-mobile">Tap for details</span>
              </p>
            )}
          </div>
        </article>

        {flippable && (
          <article className="blog-card blog-card--back">
            <div className="blog-card__shine" aria-hidden />
            <p className="blog-card__back-label">Post details</p>
            <h3 className="blog-card__title blog-card__title--back">{post.title}</h3>
            <p className="blog-card__excerpt blog-card__excerpt--full">{excerpt}</p>
            <BlogCardMeta post={post} readTime={readTime} />
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-card__read-link"
                onClick={(event) => event.stopPropagation()}
              >
                Read article
                <FiArrowUpRight size={14} aria-hidden />
              </a>
            )}
          </article>
        )}
      </div>
    </div>
  );
}

function BlogCardTop({ post, href }: { post: BlogPost; href: string }) {
  return (
    <div className="blog-card__top">
      {post.category ? <span className="blog-card__category">{post.category}</span> : <span />}
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="blog-card__arrow"
          aria-label={`Open ${post.title}`}
          onClick={(event) => event.stopPropagation()}
        >
          <FiArrowUpRight size={14} />
        </a>
      ) : (
        <span className="blog-card__arrow blog-card__arrow--static" aria-hidden>
          <FiArrowUpRight size={14} />
        </span>
      )}
    </div>
  );
}

function BlogCardMeta({ post, readTime }: { post: BlogPost; readTime: string }) {
  return (
    <div className="blog-card__meta">
      {post.publishedAt ? <span className="blog-card__date">{post.publishedAt}</span> : <span />}
      <span className="blog-card__read-time">
        <FiClock size={12} aria-hidden />
        {readTime}
      </span>
    </div>
  );
}
