import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { FUNDING_PATH } from '@/lib/kfsFunding';

const STORAGE_KEY = 'kfs-2027-bar-closed';
const BAR_HEIGHT = '36px';

const readClosed = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

/** Site-wide KFS announcement above the navigation; closing it is remembered. */
const AnnouncementBar = () => {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const [closed, setClosed] = useState(readClosed);
  const visible = !closed && pathname.replace(/\/+$/, '') !== FUNDING_PATH;

  // Pages reserve room for the bar so it never covers their first block.
  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.style.setProperty('--announcement-height', BAR_HEIGHT);
    else root.style.removeProperty('--announcement-height');
    return () => {
      root.style.removeProperty('--announcement-height');
    };
  }, [visible]);

  if (!visible) return null;
  const pl = language !== 'en';

  const close = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* Storage can be blocked; the bar still closes for this view. */
    }
    setClosed(true);
  };

  return (
    <div
      data-announcement-bar
      className="relative flex items-center bg-primary font-sans text-primary-foreground"
      style={{ height: BAR_HEIGHT }}
    >
      <Link
        to={FUNDING_PATH}
        className="block min-w-0 flex-1 truncate px-4 text-center text-xs font-medium sm:text-sm"
      >
        <span className="sm:hidden">
          {pl ? 'KFS 2027: do 90% na szkolenia AI. Sprawdź →' : 'KFS 2027: up to 90% for AI training →'}
        </span>
        <span className="hidden sm:inline">
          {pl
            ? 'KFS 2027: szkolenia AI nawet w 90% opłacone z dofinansowania. Sprawdź, ile dostaniesz →'
            : 'KFS 2027: AI training up to 90% covered by funding. Check how much you can get →'}
        </span>
      </Link>
      <button
        type="button"
        onClick={close}
        aria-label={pl ? 'Zamknij ogłoszenie' : 'Close announcement'}
        className="flex h-9 w-9 shrink-0 items-center justify-center transition-opacity hover:opacity-70"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default AnnouncementBar;
