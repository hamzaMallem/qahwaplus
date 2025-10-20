"use client";

import Link from "next/link";
import styles from "./SiteHeader.module.css";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/(services)", label: "Services" },
  { href: "/(services)/service-details", label: "Treatments" },
  { href: "/(blogs)", label: "Insights" },
  { href: "/(otherPages)/about-us", label: "About" },
  { href: "/(otherPages)/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className={styles.wrapper}>
      <div className={styles.shell}>
        <Link href="/" className={styles.brand} aria-label="Carenow home">
          <span className={styles.brandMark}>Carenow</span>
          <span className={styles.brandTagline}>Dental & Medical Care</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.ctaGroup}>
          <Link href="tel:+18004445890" className={styles.phone}>
            <span className={styles.phoneLabel}>Emergency line</span>
            <span className={styles.phoneNumber}>+1 (800) 444 5890</span>
          </Link>
          <Link href="/(otherPages)/book-appointment" className={styles.primaryCta}>
            Book appointment
          </Link>
        </div>
      </div>
    </header>
  );
}
