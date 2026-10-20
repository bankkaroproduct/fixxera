"use client";
import { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link } from "@/components/Link";
import NavLink from "@/components/NavLink";
import { analytics } from "@/services/analytics";
import {
  trackNavHomeClicked,
  trackNavDiscoverClicked,
  trackNavToolsDropdownOpened,
  trackNavToolSelected,
  trackNavBlogsClicked,
  trackNavLogoClicked,
} from "@/services/journeyTrack";
import { brandConfig } from "@/config/brand.config";
import { useAutoHideNav } from "@/hooks/useAutoHideNav";

type MobileNavItem = {
  label: string;
  to?: string;
  description?: string;
  action?: () => void;
};

type MobileSection = {
  title: string;
  items: MobileNavItem[];
};

interface MobileMenuOverlayProps {
  open: boolean;
  onClose: () => void;
  sections: MobileSection[];
  logoSrc: string;
  triggerRef: React.RefObject<HTMLButtonElement>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

const MobileMenuOverlay = ({
  open,
  onClose,
  sections,
  logoSrc,
  triggerRef,
}: MobileMenuOverlayProps) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstFocusRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusedElementRef = useRef<HTMLElement | null>(null);

  // Mount only when open to avoid unnecessary portals
  if (typeof document === "undefined") return null;

  useEffect(() => {
    if (!open) return;

    // Save previously focused element to restore later
    previousFocusedElementRef.current = document.activeElement as HTMLElement | null;

    const dialog = dialogRef.current;
    if (!dialog) return;

    // Initial focus: first focusable within, else dialog itself
    const focusable = dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    const first = focusable[0] || dialog;
    first.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!open) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab") {
        const focusables = dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        if (focusables.length === 0) {
          event.preventDefault();
          dialog.focus();
          return;
        }

        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        const isShift = event.shiftKey;
        const current = document.activeElement as HTMLElement | null;

        if (!current) return;

        if (!isShift && current === lastEl) {
          event.preventDefault();
          firstEl.focus();
        } else if (isShift && current === firstEl) {
          event.preventDefault();
          lastEl.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  // Restore focus to trigger when closing
  useEffect(() => {
    if (!open && previousFocusedElementRef.current) {
      previousFocusedElementRef.current.focus();
    }
  }, [open]);

  if (!open) return null;

  const handleBackdropClick = () => {
    onClose();
  };

  const handleDialogClick: React.MouseEventHandler<HTMLDivElement> = (event) => {
    event.stopPropagation();
  };

  const mobileLinkClass =
    "block rounded-panel border border-brand-primary/15 px-5 py-4 text-base font-medium text-brand-ink hover:border-brand-primary/30 hover:bg-brand-primary/5 transition-colors";

  const content = (
    <>
      {/* Backdrop */}
      <div
        className="menu-backdrop lg:hidden"
        aria-hidden="true"
        onClick={handleBackdropClick}
      />

      {/* Drawer (slides in from the right) */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Main navigation"
        className="menu-overlay open safe-area-inset-top lg:hidden"
        onClick={handleBackdropClick}
      >
        <div
          className="relative flex flex-col flex-1 bg-white"
          onClick={handleDialogClick}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-4 pb-3 border-b border-brand-primary/10">
            <div className="flex items-center gap-3 min-w-0">
              <img src={logoSrc} alt={brandConfig.name} className="h-9 w-auto flex-shrink-0 object-contain" />
              <span className="font-serif text-lg text-brand-ink truncate">
                {brandConfig.name}
              </span>
            </div>
            <button
              ref={firstFocusRef}
              className="sm-icon-btn"
              onClick={onClose}
              aria-label="Close menu"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 bg-white">
            {/* Home */}
            <Link
              to="/"
              className={mobileLinkClass}
              onClick={() => { trackNavHomeClicked('home'); onClose(); }}
            >
              Home
            </Link>

            {/* Discover */}
            <Link
              to="/cards"
              className={mobileLinkClass}
              onClick={() => { trackNavDiscoverClicked('discover'); onClose(); }}
            >
              Discover
            </Link>

            {/* Tools Section */}
            <div className="space-y-3 pt-2" onMouseEnter={() => trackNavToolsDropdownOpened()}>
              <p className="sm-eyebrow px-1">
                Tools
              </p>
              <div className="space-y-2">
                {sections
                  .find((s) => s.title === "Tools")
                  ?.items.map((tool) =>
                    tool.to ? (
                      <Link
                        key={tool.to}
                        to={tool.to}
                        className="block rounded-panel border border-brand-primary/15 px-5 py-4 hover:border-brand-primary/30 hover:bg-brand-primary/5 transition-colors"
                        onClick={() => { trackNavToolSelected(tool.label); onClose(); }}
                      >
                        <div className="font-medium text-brand-ink">
                          {tool.label}
                        </div>
                        {tool.description && (
                          <p className="text-xs text-brand-primary/70 mt-1">
                            {tool.description}
                          </p>
                        )}
                      </Link>
                    ) : null
                  )}
              </div>
            </div>

            {/* Blogs */}
            <Link
              to="/blogs"
              className={mobileLinkClass}
              onClick={() => { trackNavBlogsClicked('blogs'); onClose(); }}
            >
              Blogs
            </Link>

            <Link
              to="/card-genius"
              className="sm-btn-primary w-full"
              onClick={() => { trackNavToolSelected('Super Card Genius'); onClose(); }}
            >
              Find My Card →
            </Link>
          </div>

          <div className="px-6 py-4 border-t border-brand-primary/10 bg-white">
            <p className="text-center text-xs text-brand-primary/70">
              Tap outside or press Esc to close
            </p>
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(content, document.body);
};

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const scrollYRef = useRef(0);

  // Auto-hide navigation on scroll
  const { style, isVisible } = useAutoHideNav({
    threshold: 10,
    duration: 300,
  });

  // Update CSS variable for nav height based on visibility
  const navHeight = isVisible ? '72px' : '0rem';

  // Body scroll lock with scroll position preservation (iOS friendly)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const body = document.body;

    if (isMobileMenuOpen) {
      scrollYRef.current = window.scrollY || window.pageYOffset || 0;
      body.classList.add('menu-scroll-lock');
      body.style.top = `-${scrollYRef.current}px`;
    } else {
      const prevTop = body.style.top;
      body.classList.remove('menu-scroll-lock');
      body.style.top = '';

      if (prevTop) {
        const y = Math.abs(parseInt(prevTop, 10)) || scrollYRef.current;
        window.scrollTo(0, y);
      }
    }

    return () => {
      body.classList.remove('menu-scroll-lock');
      body.style.top = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks: MobileNavItem[] = useMemo(() => ([
    { label: 'Home', to: '/', action: () => { analytics.trackMenuClick('Home'); trackNavHomeClicked('home'); } },
    { label: 'Discover', to: '/cards', action: () => { analytics.trackMenuClick('Discover'); trackNavDiscoverClicked('discover'); } },
    // About is hidden until Steady Money supplies its own content
  ]), []);

  const toolLinks: MobileNavItem[] = useMemo(() => ([
    { label: 'Super Card Genius', description: 'AI finds the right card for you.', to: '/card-genius', action: () => { analytics.trackMenuClick('Super Card Genius'); trackNavToolSelected('Super Card Genius'); } },
    { label: 'Category Card Genius', description: 'Find the best card for your spend style.', to: '/card-genius-category', action: () => { analytics.trackMenuClick('Category Card Genius'); trackNavToolSelected('Category Card Genius'); } },
    { label: 'Beat My Card', description: 'See if you can upgrade your card.', to: '/beat-my-card', action: () => { analytics.trackMenuClick('Beat My Card'); trackNavToolSelected('Beat My Card'); } },
  ]), []);

  const mobileSections: MobileSection[] = useMemo(() => ([
    {
      title: 'Navigate',
      items: navLinks
    },
    {
      title: 'Tools',
      items: toolLinks
    }
  ]), [navLinks, toolLinks]);

  const navLinkClass = "text-sm font-medium text-brand-text hover:text-brand-primary transition-colors";
  const navActiveClass = "text-brand-primary";

  return <nav
    className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-brand-primary/10 overflow-visible will-change-transform"
    style={{
      ...style,
      '--nav-height': navHeight,
      backgroundColor: brandConfig.headerBgColor,
    } as React.CSSProperties}
  >
    <div className="container mx-auto overflow-visible">
      <div className="flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 min-w-0" onClick={() => trackNavLogoClicked()}>
          <img src={brandConfig.logo} alt={brandConfig.name} className="h-10 w-auto flex-shrink-0 object-contain" />
          <span className="font-serif text-xl text-brand-ink hidden sm:inline">{brandConfig.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map(link => (
            <NavLink
              key={link.label}
              to={link.to!}
              className={navLinkClass}
              activeClassName={navActiveClass}
              onClick={link.action}
            >
              {link.label}
            </NavLink>
          ))}

          {/* Tools Dropdown */}
          <div className="relative group" onMouseEnter={() => trackNavToolsDropdownOpened()}>
            <button
              className={`${navLinkClass} flex items-center gap-1`}
              onFocus={() => trackNavToolsDropdownOpened()}
            >
              Tools
              <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 absolute top-full right-0 mt-2 w-72 bg-white border border-brand-primary/10 rounded-panel py-2 z-[100]">
              {toolLinks.map(tool => (
                <Link
                  key={tool.to}
                  to={tool.to!}
                  className="block px-4 py-2.5 text-brand-ink hover:bg-brand-primary/5 transition-colors"
                  onClick={tool.action}
                >
                  <div className="text-sm font-medium">{tool.label}</div>
                  <div className="text-xs text-brand-primary/70">{tool.description}</div>
                </Link>
              ))}
            </div>
          </div>

          <NavLink
            to="/blogs"
            className={navLinkClass}
            activeClassName={navActiveClass}
            onClick={() => trackNavBlogsClicked('blogs')}
          >
            Blogs
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/card-genius"
            className="sm-btn-primary hidden lg:inline-flex"
            onClick={() => { analytics.trackMenuClick('Super Card Genius'); trackNavToolSelected('Super Card Genius'); }}
          >
            Find My Card →
          </Link>

          {/* Mobile menu trigger */}
          <button
            ref={menuTriggerRef}
            className="sm-icon-btn lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>

    {/* Mobile Menu Drawer (portal overlay) */}
    <MobileMenuOverlay
      open={isMobileMenuOpen}
      onClose={() => setIsMobileMenuOpen(false)}
      sections={mobileSections}
      logoSrc={brandConfig.logo}
      triggerRef={menuTriggerRef}
    />

  </nav>;
};
export default Navigation;
