import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { BRAND_NAME, DEFAULT_PROFILES } from '@/constants/app';
import { useProfile } from '@/context/ProfileContext';

export default function ProfileSelectPage() {
  const { setActiveProfile } = useProfile();
  const navigate = useNavigate();

  function handleSelect(profileId: string) {
    const profile = DEFAULT_PROFILES.find((p) => p.id === profileId);
    if (!profile) return;
    setActiveProfile(profile);
    navigate('/');
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink-950 bg-marquee-glow px-4">
      <span className="mb-10 font-display text-3xl tracking-[0.2em] text-marquee">
        {BRAND_NAME}
      </span>

      <h1 className="mb-10 font-display text-2xl font-semibold tracking-wide text-bone sm:text-3xl">
        Who&rsquo;s watching?
      </h1>

      <ul className="flex flex-wrap justify-center gap-6 sm:gap-8">
        {DEFAULT_PROFILES.map((profile, i) => (
          <motion.li
            key={profile.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              type="button"
              onClick={() => handleSelect(profile.id)}
              className="group flex flex-col items-center gap-3"
            >
              <span
                className="flex h-24 w-24 items-center justify-center rounded-lg font-display text-4xl font-bold text-ink-950 shadow-card transition-all duration-200 group-hover:scale-105 group-hover:shadow-glow sm:h-32 sm:w-32"
                style={{ backgroundColor: profile.avatarColor }}
              >
                {profile.name.charAt(0)}
              </span>
              <span className="text-sm font-medium text-bone-muted transition-colors group-hover:text-bone">
                {profile.name}
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <button
        type="button"
        className="mt-14 flex items-center gap-2 rounded-md border border-ink-700 px-5 py-2.5 text-sm font-medium text-bone-muted transition-colors hover:border-bone-faint hover:text-bone"
      >
        <Pencil size={14} /> Manage Profiles
      </button>
    </div>
  );
}
