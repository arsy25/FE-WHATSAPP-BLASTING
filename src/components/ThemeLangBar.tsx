import { memo } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';
import { useLanguage, LANG_LABELS, type Lang } from '@/hooks/use-language';

const ThemeLangBar = memo(() => {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center justify-between gap-2">
      {/* Language selector */}
      <div className="flex items-center gap-1 flex-wrap">
        {(Object.keys(LANG_LABELS) as Lang[]).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`px-2 py-1 rounded-lg text-[10px] font-medium transition-all duration-200 ${
              lang === l
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'glass-button text-muted-foreground hover:text-foreground'
            }`}
          >
            {LANG_LABELS[l]}
          </button>
        ))}
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="glass-button p-2 rounded-xl text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105 active:scale-95"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>
    </div>
  );
});

ThemeLangBar.displayName = 'ThemeLangBar';

export default ThemeLangBar;
