import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { ease, springs } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { useContactModal } from '../context/ContactModalContext';
import { useLenis } from '../context/LenisContext';

interface SearchItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  href?: string;
  action?: 'route' | 'contact' | 'external' | 'anchor';
  disabled?: boolean;
  tag?: string;
  keywords?: string;
}

interface SearchExpandProps {
  onCloseMenu: () => void;
  focusRequestToken: number;
  onExpandChange?: (expanded: boolean) => void;
  variant?: 'pill' | 'inline';
}

function scoreMatch(title: string, keywords: string | undefined, query: string): number {
  const t = title.toLowerCase();
  if (t === query) return 100;
  if (t.startsWith(query)) return 85;

  const words = t.split(/[\s\-_/.,]+/);
  if (words.some((w) => w.startsWith(query))) return 65;
  if (t.includes(query)) return 45;

  if (keywords) {
    const kw = keywords.toLowerCase();
    const kwWords = kw.split(/[\s\-_/.,]+/);
    if (kwWords.some((w) => w.startsWith(query))) return 25;
    if (kw.includes(query)) return 15;
  }

  return 0;
}

function renderHighlightedTitle(title: string, query: string, isHighlighted: boolean) {
  const q = query.trim();
  if (!q) {
    return (
      <span className={isHighlighted ? 'text-white font-medium' : 'text-[#a8a8a8]'}>
        {title}
      </span>
    );
  }

  const lowerTitle = title.toLowerCase();
  const lowerQuery = q.toLowerCase();
  const matchIdx = lowerTitle.indexOf(lowerQuery);

  if (matchIdx === -1) {
    return <span className="text-[#a8a8a8]">{title}</span>;
  }

  const before = title.slice(0, matchIdx);
  const matched = title.slice(matchIdx, matchIdx + q.length);
  const after = title.slice(matchIdx + q.length);

  return (
    <span>
      {before && <span className="text-[#a8a8a8]">{before}</span>}
      <span className="text-white font-semibold">{matched}</span>
      {after && <span className="text-[#a8a8a8]">{after}</span>}
    </span>
  );
}

export const SearchExpand: React.FC<SearchExpandProps> = ({
  onCloseMenu,
  focusRequestToken,
  onExpandChange,
  variant = 'pill',
}) => {
  const { reduce } = useMotionPrefs();
  const { open: openContactModal } = useContactModal();
  const lenis = useLenis();
  const location = useLocation();
  const navigate = useNavigate();

  const [isExpanded, setIsExpanded] = useState(false);
  const [isInlineFocused, setIsInlineFocused] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();
  const highlightLayoutId = useId();

  const index = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [
      { id: 'page-home', title: 'Home', category: 'Page', href: '/', action: 'route' },
      { id: 'page-work', title: 'Work', category: 'Page', href: '/work', action: 'route', keywords: 'work projects portfolio selected websites' },
      { id: 'page-about', title: 'About', category: 'Page', href: '/about', action: 'route' },
    ];

    if (siteConfig.features.stories) {
      items.push({
        id: 'page-stories',
        title: 'Stories',
        category: 'Page',
        href: '/stories',
        action: 'route',
      });
    }

    items.push({
      id: 'page-contact',
      title: 'Contact',
      category: 'Page',
      href: '/contact',
      action: 'route',
      keywords: "let's talk email message enquiry",
    });

    if (siteConfig.features.stories) {
      for (const ch of siteConfig.stories.chapters) {
        items.push({
          id: `story-${ch.n}`,
          title: ch.title,
          category: `Story · ${ch.n}`,
          href: `/stories#chapter-${ch.n}`,
          action: 'route',
          keywords: ch.text,
        });
      }
    }

    for (const skill of siteConfig.skills) {
      items.push({
        id: `skill-${skill}`,
        title: skill,
        category: 'Skill',
        href: '/about',
        action: 'route',
      });
    }

    for (const project of siteConfig.projects) {
      items.push({
        id: `project-${project.slug}`,
        title: project.title,
        category: project.tag,
        href: project.liveUrl,
        action: 'external',
        keywords: `${project.tag} ${project.summary}`,
      });
    }

    for (const achievement of siteConfig.achievements.items) {
      const meta =
        achievement.issuer?.trim() ||
        achievement.place?.trim() ||
        achievement.organization?.trim() ||
        '';
      items.push({
        id: `achievement-${achievement.slug}`,
        title: achievement.title,
        category: achievement.type,
        href: '/#achievements',
        action: 'anchor',
        keywords: `${achievement.type} ${meta}`,
      });
    }

    items.push({
      id: 'statement-how-i-build',
      title: siteConfig.statement.label,
      subtitle: 'Yes, I use AI to code...',
      category: 'Statement',
      href: '/#statement',
      action: 'anchor',
      keywords: `${siteConfig.statement.text} ${siteConfig.statement.keywords.join(' ')}`,
    });

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const limit = variant === 'inline' ? 5 : 6;
    if (!q) {
      return index.slice(0, limit);
    }

    return index
      .map((item) => ({
        item,
        score: scoreMatch(item.title, item.keywords, q),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((entry) => entry.item);
  }, [index, query, variant]);

  useEffect(() => {
    onExpandChange?.(isExpanded);
  }, [isExpanded, onExpandChange]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Expand and focus when triggered by Cmd/Ctrl+K
  useEffect(() => {
    if (focusRequestToken <= 0) return;
    setIsExpanded(true);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [focusRequestToken]);

  const expandAndFocus = () => {
    setIsExpanded(true);
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const collapse = () => {
    setIsExpanded(false);
    setQuery('');
    setActiveIndex(0);
    inputRef.current?.blur();
  };

  const activateItem = (item: SearchItem) => {
    if (item.disabled) return;

    const triggerRect = containerRef.current?.getBoundingClientRect() ?? null;
    collapse();
    onCloseMenu();

    if (item.action === 'contact') {
      window.setTimeout(() => {
        openContactModal(triggerRect);
      }, 60);
      return;
    }

    if (item.action === 'external' && item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }

    if (item.action === 'anchor' && item.href) {
      const [pathPart, hashPart] = item.href.split('#');
      if (location.pathname === (pathPart || '/') && hashPart) {
        const scrollOffset = hashPart === 'statement' ? 0 : -100;
        window.setTimeout(() => {
          const targetEl = document.getElementById(hashPart);
          if (!targetEl) return;
          if (lenis) {
            lenis.scrollTo(targetEl, { offset: scrollOffset, force: true });
          } else {
            const top = targetEl.getBoundingClientRect().top + window.scrollY + scrollOffset;
            window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
          }
        }, 80);
      } else {
        navigate(item.href);
      }
      return;
    }

    if (item.href) {
      navigate(item.href);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) {
        activateItem(target);
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      e.nativeEvent.stopImmediatePropagation?.();
      if (query.length > 0) {
        setQuery('');
      } else {
        collapse();
      }
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const nextFocus = e.relatedTarget as Node | null;
    if (nextFocus && containerRef.current?.contains(nextFocus)) {
      return;
    }
    if (query.trim() === '') {
      collapse();
    }
  };

  const activeItem = results[activeIndex];
  const activeOptionId = activeItem ? `${listboxId}-opt-${activeItem.id}` : undefined;

  if (variant === 'inline') {
    const showInlineResults = isInlineFocused || query.trim().length > 0;
    return (
      <div
        ref={containerRef}
        onBlur={(e) => {
          const nextFocus = e.relatedTarget as Node | null;
          if (nextFocus && containerRef.current?.contains(nextFocus)) {
            return;
          }
          setIsInlineFocused(false);
        }}
        className="w-full"
      >
        <div className="w-full h-[52px] px-4 rounded-[16px] border border-white/15 bg-[#0a0a0a] text-white flex items-center gap-3 focus-within:border-[var(--red-400)] focus-within:ring-2 focus-within:ring-[rgba(255,45,61,0.35)]">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="shrink-0 text-[#a8a8a8]"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onFocus={() => setIsInlineFocused(true)}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search pages, stories and skills"
            role="combobox"
            aria-expanded={showInlineResults}
            aria-controls={listboxId}
            aria-activedescendant={activeOptionId}
            aria-autocomplete="list"
            aria-label="Search pages, stories and skills"
            className="flex-1 min-w-0 bg-transparent text-[16px] text-white placeholder:text-[#777] focus:outline-none"
          />
          {query.length > 0 && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-[#8a8a8a] active:text-white"
            >
              ×
            </button>
          )}
        </div>

        {/* In-flow results pushing list down (max 5 rows, 56px each) */}
        {showInlineResults && (
          <div
            id={listboxId}
            role="listbox"
            aria-label="Search results"
            className="mt-2 bg-[#141414] border border-white/12 rounded-[18px] p-1.5"
          >
            {results.length > 0 ? (
              <div className="flex flex-col">
                {results.map((item, idx) => {
                  const isHighlighted = idx === activeIndex;
                  const optionId = `${listboxId}-opt-${item.id}`;
                  return (
                    <button
                      key={item.id}
                      id={optionId}
                      type="button"
                      role="option"
                      aria-selected={isHighlighted}
                      aria-disabled={item.disabled || undefined}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => activateItem(item)}
                      className={`relative w-full h-[56px] flex items-center justify-between gap-3 px-4 rounded-[14px] text-left active:bg-[rgba(255,45,61,0.12)] ${
                        isHighlighted ? 'bg-[rgba(255,45,61,0.12)]' : ''
                      } ${item.disabled ? 'cursor-default opacity-70' : 'cursor-pointer'}`}
                    >
                      {isHighlighted && (
                        <span
                          aria-hidden="true"
                          className="absolute left-1.5 top-3 bottom-3 w-[2.5px] rounded-full bg-[var(--red-500)]"
                        />
                      )}
                      <span className="relative z-10 text-[15px] truncate">
                        {renderHighlightedTitle(item.title, query, isHighlighted)}
                      </span>
                      <span className="relative z-10 text-[13px] text-[#777] shrink-0">
                        {item.tag || item.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="px-4 h-[56px] flex items-center text-[14px] text-[#8a8a8a] select-none">
                No results. Try 'about' or 'python'.
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onBlur={handleBlur}
      className={`relative flex justify-end ${isExpanded ? 'w-full sm:w-[min(420px,100%)]' : ''}`}
    >
      <motion.div
        layout={!reduce}
        transition={reduce ? { duration: 0.2 } : springs.pill}
        onClick={() => {
          if (!isExpanded) expandAndFocus();
        }}
        className={`relative flex items-center h-[48px] rounded-full border bg-[#0a0a0a]/90 text-white overflow-hidden focus-within:border-[var(--red-400)] focus-within:ring-2 focus-within:ring-[rgba(255,45,61,0.35)] ${
          isExpanded
            ? 'w-full sm:w-[min(420px,100%)] px-4 gap-3 border-[rgba(255,45,61,0.45)]'
            : 'w-[48px] justify-center cursor-pointer border-white/15 hover:border-[rgba(255,45,61,0.5)] transition-colors'
        }`}
      >
        {/* Search Icon */}
        <motion.span
          layout={!reduce ? 'position' : false}
          transition={reduce ? { duration: 0.2 } : springs.pill}
          className="shrink-0 text-[#a8a8a8] flex items-center justify-center"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
        </motion.span>

        {/* Collapsed accessible trigger button */}
        {!isExpanded && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              expandAndFocus();
            }}
            aria-label="Open search (Ctrl+K)"
            className="absolute inset-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] cursor-pointer"
          />
        )}

        {/* Expanded Input + Esc hint */}
        {isExpanded && (
          <>
            <motion.input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search pages, stories and skills"
              role="combobox"
              aria-expanded={isExpanded}
              aria-controls={listboxId}
              aria-activedescendant={activeOptionId}
              aria-autocomplete="list"
              aria-label="Search pages, stories and skills"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0.2 : 0.2, delay: reduce ? 0 : 0.06 }}
              className="flex-1 min-w-0 bg-transparent text-[16px] text-white placeholder:text-[#777] focus:outline-none"
            />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0.2 : 0.2, delay: reduce ? 0 : 0.1 }}
              className="shrink-0 text-[12px] text-[#8a8a8a] border border-white/12 rounded-md px-1.5 py-0.5 select-none"
            >
              Esc
            </motion.span>
          </>
        )}
      </motion.div>

      {/* Results Dropdown */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-label="Search results"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0.2 : 0.3, ease: ease.out }}
            className="absolute right-0 top-[calc(100%+10px)] w-full sm:w-[420px] bg-[#141414] border border-white/12 rounded-[24px] p-[8px] shadow-2xl z-50"
          >
            {results.length > 0 ? (
              <div className="flex flex-col">
                {results.map((item, idx) => {
                  const isHighlighted = idx === activeIndex;
                  const optionId = `${listboxId}-opt-${item.id}`;

                  return (
                    <button
                      key={item.id}
                      id={optionId}
                      type="button"
                      role="option"
                      aria-selected={isHighlighted}
                      aria-disabled={item.disabled || undefined}
                      onMouseDown={(e) => {
                        // Prevent input blur before click activates
                        e.preventDefault();
                      }}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => activateItem(item)}
                      className={`relative w-full flex items-center justify-between gap-3 px-4 py-3 rounded-[16px] text-left transition-colors ${
                        item.disabled ? 'cursor-default opacity-70' : 'cursor-pointer'
                      }`}
                    >
                      {isHighlighted &&
                        (reduce ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 rounded-[16px] bg-[rgba(255,45,61,0.12)]"
                          >
                            <span className="absolute left-1.5 top-2.5 bottom-2.5 w-[2.5px] rounded-full bg-[var(--red-500)]" />
                          </span>
                        ) : (
                          <motion.span
                            layoutId={highlightLayoutId}
                            transition={springs.pill}
                            aria-hidden="true"
                            className="absolute inset-0 rounded-[16px] bg-[rgba(255,45,61,0.12)]"
                          >
                            <span className="absolute left-1.5 top-2.5 bottom-2.5 w-[2.5px] rounded-full bg-[var(--red-500)]" />
                          </motion.span>
                        ))}

                      <span className="relative z-10 flex flex-col min-w-0">
                        <span className="text-[15px] truncate">
                          {renderHighlightedTitle(item.title, query, isHighlighted)}
                        </span>
                        {item.subtitle && (
                          <span className="text-[12px] text-[#777] truncate mt-0.5">
                            {item.subtitle}
                          </span>
                        )}
                      </span>

                      <span className="relative z-10 flex items-center gap-2 shrink-0">
                        {item.tag ? (
                          <span className="text-[12px] text-[#777] px-2 py-0.5 rounded-full border border-white/10">
                            {item.tag}
                          </span>
                        ) : (
                          <span className="text-[13px] text-[#777]">{item.category}</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="px-4 py-3.5 text-[14px] text-[#8a8a8a] select-none">
                No results. Try 'about' or 'python'.
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
