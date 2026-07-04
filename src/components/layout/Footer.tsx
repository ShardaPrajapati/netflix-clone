import { useState } from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { BRAND_NAME } from '@/constants/app';

const LINK_COLUMNS = [
  {
    heading: 'Explore',
    links: ['Series', 'Movies', 'New & Popular', 'My List'],
  },
  {
    heading: 'Account',
    links: ['Manage Profiles', 'Account Settings', 'Playback Settings', 'Gift Cards'],
  },
  {
    heading: 'Support',
    links: ['Help Center', 'Contact Us', 'Supported Devices', 'Terms of Use'],
  },
  {
    heading: 'Company',
    links: ['About astutebuilds', 'Careers', 'Press', 'Privacy'],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubmitted(true);
  }

  return (
    <footer className="border-t border-ink-800 bg-ink-950 px-4 py-14 sm:px-8">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-10 flex flex-col justify-between gap-8 border-b border-ink-800 pb-10 lg:flex-row lg:items-center">
          <div>
            <p className="font-display text-xl tracking-wide text-marquee">{BRAND_NAME}</p>
            <p className="mt-2 max-w-sm text-sm text-bone-faint">
              Every story, every angle. Original series and films, streaming anywhere.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2">
            <label htmlFor="newsletter-email" className="text-sm font-medium text-bone">
              Get updates on new releases
            </label>
            <div className="flex gap-2">
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md border border-ink-700 bg-ink-900 px-4 py-2.5 text-sm text-bone placeholder:text-bone-faint focus:border-marquee"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-marquee px-4 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03] active:scale-95"
              >
                Sign Up
              </button>
            </div>
            <p className="text-xs text-bone-faint" role="status">
              {submitted ? 'You\u2019re on the list \u2014 thanks!' : 'No spam. Unsubscribe anytime.'}
            </p>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {LINK_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="mb-3 text-sm font-semibold text-bone">{col.heading}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-bone-faint transition-colors hover:text-bone hover:underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-ink-800 pt-6 sm:flex-row sm:items-center">
          <div className="flex gap-4">
            {[
              { Icon: Facebook, label: 'Facebook' },
              { Icon: Instagram, label: 'Instagram' },
              { Icon: Twitter, label: 'Twitter' },
              { Icon: Youtube, label: 'YouTube' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="text-bone-faint transition-colors hover:text-marquee"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
          <p className="text-xs text-bone-faint">
            © {new Date().getFullYear()} {BRAND_NAME} Streaming, Inc. A fictional demo product.
          </p>
        </div>
      </div>
    </footer>
  );
}
