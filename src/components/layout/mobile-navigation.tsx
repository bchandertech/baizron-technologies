"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type {
  FocusEvent as ReactFocusEvent,
  KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { serviceNavigation, siteNavigation, siteQuoteCta } from "@/config/site";
import { Button } from "@/components/ui/button";
import buttonStyles from "@/components/ui/button.module.css";
import styles from "./header.module.css";

const mobileNavigationId = "mobile-primary-navigation";

function isActiveRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getNavigationLinkClass(isMobile: boolean, isActive: boolean) {
  return [
    isMobile ? styles.mobileNavLink : styles.navLink,
    isActive ? styles.activeNavLink : "",
  ]
    .filter(Boolean)
    .join(" ");
}

type ServicesDropdownProps = {
  id: string;
  isActive: boolean;
  isMobile: boolean;
  isOpen: boolean;
  pathname: string;
  onNavigate?: () => void;
  onOpenChange: (isOpen: boolean) => void;
  setTriggerRef?: (element: HTMLButtonElement | null) => void;
};

function ServicesDropdown({
  id,
  isActive,
  isMobile,
  isOpen,
  pathname,
  onNavigate,
  onOpenChange,
  setTriggerRef,
}: ServicesDropdownProps) {
  const itemRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const triggerClassName = [
    getNavigationLinkClass(isMobile, isActive),
    styles.servicesTrigger,
    isOpen ? styles.servicesTriggerOpen : "",
  ]
    .filter(Boolean)
    .join(" ");

  function handleKeyDown(event: ReactKeyboardEvent<HTMLLIElement>) {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      event.stopPropagation();
      onOpenChange(false);
      triggerRef.current?.focus();
    }
  }

  function handleBlur(event: ReactFocusEvent<HTMLLIElement>) {
    const nextTarget = event.relatedTarget;

    if (
      !(nextTarget instanceof Node) ||
      !event.currentTarget.contains(nextTarget)
    ) {
      onOpenChange(false);
    }
  }

  return (
    <li
      ref={itemRef}
      className={styles.servicesItem}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => {
        if (!isMobile) {
          onOpenChange(true);
        }
      }}
      onMouseLeave={() => {
        if (!itemRef.current?.contains(document.activeElement)) {
          onOpenChange(false);
        }
      }}
    >
      <button
        ref={(element) => {
          triggerRef.current = element;
          setTriggerRef?.(element);
        }}
        aria-controls={id}
        aria-expanded={isOpen}
        className={triggerClassName}
        onClick={() => onOpenChange(isMobile ? !isOpen : true)}
        onFocus={() => {
          if (!isMobile) {
            onOpenChange(true);
          }
        }}
        type="button"
      >
        <span>Services</span>
        <span aria-hidden="true" className={styles.dropdownChevron} />
      </button>
      <div
        aria-hidden={!isOpen}
        className={`${styles.servicesMenu} ${isOpen ? styles.servicesMenuOpen : ""} ${isMobile ? styles.mobileServicesMenu : ""}`}
        id={id}
        inert={!isOpen}
      >
        <ul className={styles.serviceList}>
          <li>
            <Link
              aria-current={pathname === "/services" ? "page" : undefined}
              className={styles.serviceLink}
              href="/services"
              onClick={onNavigate}
              tabIndex={isOpen ? undefined : -1}
            >
              All services
            </Link>
          </li>
          {serviceNavigation.map(({ label, href }) => (
            <li key={href}>
              <Link
                aria-current={
                  isActiveRoute(pathname, href) ? "page" : undefined
                }
                className={styles.serviceLink}
                href={href}
                onClick={onNavigate}
                tabIndex={isOpen ? undefined : -1}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function MobileNavigation() {
  const pathname = usePathname() ?? "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktopServicesOpen, setIsDesktopServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstDesktopControlRef = useRef<HTMLButtonElement>(null);
  const firstMobileControlRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    firstMobileControlRef.current?.focus({ preventScroll: true });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (isMobileServicesOpen) {
          setIsMobileServicesOpen(false);
          firstMobileControlRef.current?.focus();
          return;
        }
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen, isMobileServicesOpen]);

  useEffect(() => {
    function closeMenuOnDesktopResize() {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
        setIsMobileServicesOpen(false);

        if (
          document.activeElement instanceof HTMLElement &&
          (document.activeElement.closest(`#${mobileNavigationId}`) ||
            document.activeElement === menuButtonRef.current)
        ) {
          firstDesktopControlRef.current?.focus();
        }
      }
    }

    function closeMenuOnHistoryNavigation() {
      setIsMenuOpen(false);
      setIsMobileServicesOpen(false);

      if (
        document.activeElement instanceof HTMLElement &&
        (document.activeElement.closest(`#${mobileNavigationId}`) ||
          document.activeElement === menuButtonRef.current)
      ) {
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("resize", closeMenuOnDesktopResize);
    window.addEventListener("popstate", closeMenuOnHistoryNavigation);

    return () => {
      window.removeEventListener("resize", closeMenuOnDesktopResize);
      window.removeEventListener("popstate", closeMenuOnHistoryNavigation);
    };
  }, []);

  function closeMenu() {
    setIsMenuOpen(false);
    setIsMobileServicesOpen(false);
    menuButtonRef.current?.focus();
  }

  const quoteLinkClassName = [
    buttonStyles.button,
    buttonStyles.primary,
    buttonStyles.medium,
    styles.quoteLink,
  ].join(" ");

  return (
    <div className={styles.navigation}>
      <nav aria-label="Primary navigation" className={styles.desktopNav}>
        <ul className={styles.desktopList}>
          {siteNavigation.map(({ label, href }, index) => {
            const isActive = isActiveRoute(pathname, href);

            if (label === "Services") {
              return (
                <ServicesDropdown
                  key={href}
                  id="desktop-services-menu"
                  isActive={isActiveRoute(pathname, "/services")}
                  isMobile={false}
                  isOpen={isDesktopServicesOpen}
                  pathname={pathname}
                  onNavigate={() => {
                    setIsDesktopServicesOpen(false);
                    firstDesktopControlRef.current?.focus({
                      preventScroll: true,
                    });
                  }}
                  onOpenChange={setIsDesktopServicesOpen}
                  setTriggerRef={
                    index === 0
                      ? (element) => {
                          firstDesktopControlRef.current = element;
                        }
                      : undefined
                  }
                />
              );
            }

            return (
              <li key={href}>
                <Link
                  aria-current={isActive ? "page" : undefined}
                  className={getNavigationLinkClass(false, isActive)}
                  href={href}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Link
        aria-current={
          isActiveRoute(pathname, siteQuoteCta.href) ? "page" : undefined
        }
        className={`${quoteLinkClassName} ${styles.desktopQuote}`}
        href={siteQuoteCta.href}
      >
        {siteQuoteCta.label}
      </Link>

      <Button
        ref={menuButtonRef}
        aria-controls={mobileNavigationId}
        aria-expanded={isMenuOpen}
        aria-label={
          isMenuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        className={styles.menuToggle}
        leadingIcon={
          <span
            aria-hidden="true"
            className={`${styles.menuIcon} ${isMenuOpen ? styles.menuIconOpen : ""}`}
          >
            <span />
            <span />
            <span />
          </span>
        }
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        size="small"
        variant="ghost"
      >
        {isMenuOpen ? "Close" : "Menu"}
      </Button>

      <div
        aria-hidden={!isMenuOpen}
        className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ""}`}
        id={mobileNavigationId}
        inert={!isMenuOpen}
      >
        <nav
          aria-label="Mobile navigation"
          className={styles.mobileMenuContent}
        >
          <ul className={styles.mobileList}>
            {siteNavigation.map(({ label, href }) => {
              const isActive = isActiveRoute(pathname, href);

              if (label === "Services") {
                return (
                  <ServicesDropdown
                    key={href}
                    id="mobile-services-menu"
                    isActive={isActiveRoute(pathname, "/services")}
                    isMobile
                    isOpen={isMobileServicesOpen}
                    pathname={pathname}
                    onNavigate={closeMenu}
                    onOpenChange={setIsMobileServicesOpen}
                    setTriggerRef={(element) => {
                      firstMobileControlRef.current = element;
                    }}
                  />
                );
              }

              return (
                <li key={href}>
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={getNavigationLinkClass(true, isActive)}
                    href={href}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                aria-current={
                  isActiveRoute(pathname, siteQuoteCta.href)
                    ? "page"
                    : undefined
                }
                className={`${quoteLinkClassName} ${styles.mobileQuote}`}
                href={siteQuoteCta.href}
                onClick={closeMenu}
              >
                {siteQuoteCta.label}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
