import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FOOTER_COLUMNS } from '../../data/landing';
import { BrandLogo } from '../ui/BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-midnight text-ivory on-dark border-t border-ivory/12"
      data-surface="dark"
    >
      <div className="container-editorial pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 pb-14 border-b border-rule-dark">
          {/* Brand column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link to="/" aria-label="StudyAlign home">
              <BrandLogo theme="dark" />
            </Link>
            <p className="mt-5 text-[0.92rem] leading-[1.7] text-ivory/74 max-w-[38ch]">
              Discover your future. Find your fit. A calmer way to explore international
              courses around your academic profile, preferred destination, and budget.
            </p>
            <Link
              to="/courses"
              className="mt-7 inline-flex items-center gap-2 text-[0.875rem] font-medium text-gold hover:text-ivory transition-colors editorial-underline"
            >
              <span>Begin course discovery</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Navigation columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h2 className="font-sans eyebrow-label text-gold/90 mb-5">
                  {column.heading}
                </h2>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-[0.9rem] text-ivory/76 hover:text-ivory transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar & required disclaimer */}
        <div className="pt-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="text-[0.8rem] leading-[1.6] text-ivory/62 max-w-[66ch]">
            StudyAlign is an independent educational demonstration project. Course
            information is fictional and provided for illustrative purposes only.
          </p>
          <p className="text-[0.8rem] text-ivory/62 shrink-0">
            &copy; {currentYear} StudyAlign
          </p>
        </div>
      </div>
    </footer>
  );
}
