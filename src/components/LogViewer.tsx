import { useEffect, useRef, memo } from 'react';
import { useLanguage } from '@/hooks/use-language';

export interface LogEntry {
  type: string;
  message: string;
  time: string;
}

const typeStyles: Record<string, string> = {
  success: 'text-green-500 dark:text-green-400',
  error: 'text-red-500 dark:text-red-400',
  warn: 'text-amber-500 dark:text-amber-400',
  info: 'text-blue-500 dark:text-blue-400',
  qr: 'text-violet-500 dark:text-violet-400',
  done: 'text-green-500 dark:text-green-400 font-semibold',
  status: 'text-muted-foreground',
};

const LogViewer = memo(({ logs }: { logs: LogEntry[] }) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="glass-card-strong rounded-2xl p-4 flex-1 min-h-0 flex flex-col">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
        {t('liveLog')}
      </p>
      <div className="flex-1 overflow-y-auto space-y-1 font-mono text-xs pr-1 custom-scrollbar" style={{ maxHeight: '400px' }}>
        {logs.length === 0 && (
          <p className="text-muted-foreground italic py-8 text-center">{t('noLogs')}</p>
        )}
        {logs.map((log, i) => (
          <div key={i} className="flex gap-2 py-0.5">
            <span className="text-muted-foreground shrink-0">{log.time}</span>
            <span className={typeStyles[log.type] || 'text-foreground'}>{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
});

LogViewer.displayName = 'LogViewer';

export default LogViewer;
