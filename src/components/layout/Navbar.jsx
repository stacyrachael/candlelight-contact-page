'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const links = [
  { href: '/',             label: 'Home' },
  { href: '/projects',     label: 'Our Projects' },
  { href: '/impact',       label: 'Impact' },
  { href: '/about',        label: 'About Us' },
  { href: '/gallery',      label: 'Gallery' },
  { href: '/partnerships', label: 'Partnerships' },
  { href: '/contact',      label: 'Contact' },
];

export default function Navbar({ activePath = '/' }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <Link href="/" className={styles.logo}>
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
          <path d="M17 3C17 3 9 11 9 18.5A8 8 0 0025 18.5C25 11 17 3 17 3Z" fill="#1B4332"/>
          <path d="M17 9C17 9 13 14 13 18.5A4 4 0 0021 18.5C21 14 17 9 17 9Z" fill="#52B788"/>
          <circle cx="17" cy="18.5" r="2.2" fill="#D8F3DC"/>
        </svg>
        Candlelight Kenya
      </Link>
      <ul className={styles.links}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={`${styles.link} ${activePath === href ? styles.active : ''}`}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/donate" className={styles.donate}>Donate Now</Link>
    </nav>
  );
}