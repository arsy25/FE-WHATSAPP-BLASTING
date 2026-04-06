import { useState, useEffect, useCallback } from 'react';
import { Play, Square, Loader2, MessageCircle } from 'lucide-react';
import CsvUpload from '@/components/CsvUpload';
import ImageUpload from '@/components/ImageUpload';
import LogViewer, { LogEntry } from '@/components/LogViewer';
import ThemeLangBar from '@/components/ThemeLangBar';
import { uploadCsv, uploadImage, deleteImage, startProcess, stopProcess, getStatus, createWebSocket } from '@/lib/api';
import { useLanguage } from '@/hooks/use-language';
import { useTheme } from '@/hooks/use-theme';

type AppState = 'idle' | 'uploaded' | 'running';

const Index = () => {
  const [state, setState] = useState<AppState>('idle');
  const [fileName, setFileName] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState<string | null>(null);
  const { t } = useLanguage();
  const { theme } = useTheme();

  const addLog = useCallback((entry: LogEntry) => {
    setLogs((prev) => [...prev, entry]);
  }, []);

  // WebSocket connection
  useEffect(() => {
    let ws: WebSocket | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout>;

    const connect = () => {
      try {
        ws = createWebSocket();
        ws.onmessage = (event) => {
          const data = JSON.parse(event.data);
          addLog(data);
          if (data.type === 'status') {
            if (data.message === 'idle') setState((prev) => prev === 'running' ? 'idle' : prev);
          }
          if (data.type === 'done' || (data.type === 'status' && data.message === 'idle')) {
            setState('idle');
            setFileName(null);
          }
        };
        ws.onclose = () => {
          reconnectTimer = setTimeout(connect, 3000);
        };
      } catch {
        reconnectTimer = setTimeout(connect, 3000);
      }
    };

    connect();
    return () => {
      ws?.close();
      clearTimeout(reconnectTimer);
    };
  }, [addLog]);

  // Check initial status
  useEffect(() => {
    getStatus().then(({ data }) => {
      if (data.isRunning) setState('running');
      else if (data.hasCsv) setState('uploaded');
      if (data.imageName) setImageName(data.imageName);
    }).catch(() => {});
  }, []);

  const handleUpload = async (file: File) => {
    setLoading('upload');
    try {
      await uploadCsv(file);
      setFileName(file.name);
      setState('uploaded');
      addLog({ type: 'success', message: `📁 ${t('uploadSuccess')}: "${file.name}"`, time: new Date().toLocaleTimeString('id-ID') });
    } catch (err: any) {
      addLog({ type: 'error', message: `❌ ${t('uploadFail')}: ${err.message}`, time: new Date().toLocaleTimeString('id-ID') });
    } finally {
      setLoading(null);
    }
  };

  const handleImageUpload = async (file: File) => {
    try {
      await uploadImage(file);
      setImageName(file.name);
      addLog({ type: 'success', message: `🖼️ ${t('imageUploadSuccess')}: "${file.name}"`, time: new Date().toLocaleTimeString('id-ID') });
    } catch (err: any) {
      addLog({ type: 'error', message: `❌ ${t('imageUploadFail')}: ${err.message}`, time: new Date().toLocaleTimeString('id-ID') });
    }
  };

  const handleImageRemove = async () => {
    try {
      await deleteImage();
      setImageName(null);
      addLog({ type: 'info', message: `🗑️ ${t('imageRemoved')}`, time: new Date().toLocaleTimeString('id-ID') });
    } catch {}
  };

  const handleStart = async () => {
    setLoading('start');
    try {
      await startProcess();
      setState('running');
    } catch (err: any) {
      addLog({ type: 'error', message: `❌ ${t('startFail')}: ${err.response?.data?.error || err.message}`, time: new Date().toLocaleTimeString('id-ID') });
    } finally {
      setLoading(null);
    }
  };

  const handleStop = async () => {
    setLoading('stop');
    try {
      await stopProcess();
      setState('idle');
      setFileName(null);
      setImageName(null);
    } catch (err: any) {
      addLog({ type: 'error', message: `❌ ${t('stopFail')}: ${err.response?.data?.error || err.message}`, time: new Date().toLocaleTimeString('id-ID') });
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-500 ${theme === 'dark' ? 'app-bg-dark' : 'app-bg-light'}`}>
      <div className="w-full max-w-lg flex flex-col gap-4">
        {/* Theme & Language Bar */}
        <ThemeLangBar />

        {/* Header */}
        <div className="text-center mb-1">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">{t('title')}</h1>
          </div>
          <p className="text-sm text-muted-foreground">{t('subtitle')}</p>
        </div>

        {/* Upload */}
        <CsvUpload
          onFileSelect={handleUpload}
          disabled={state === 'running' || loading === 'upload'}
          uploadedFile={loading === 'upload' ? t('uploading') : fileName}
        />

        {/* Image Upload (Optional) */}
        <ImageUpload
          onFileSelect={handleImageUpload}
          onRemove={handleImageRemove}
          disabled={state === 'running'}
          uploadedFile={imageName}
        />

        {/* Controls */}
        <div className="flex gap-3">
          <button
            onClick={handleStart}
            disabled={state !== 'uploaded' || loading !== null}
            className="flex-1 h-12 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.98] shadow-md"
          >
            {loading === 'start' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            {t('start')}
          </button>
          <button
            onClick={handleStop}
            disabled={state !== 'running' || loading !== null}
            className="flex-1 h-12 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed bg-destructive text-destructive-foreground hover:opacity-90 active:scale-[0.98] shadow-md"
          >
            {loading === 'stop' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Square className="w-4 h-4" />}
            {t('stop')}
          </button>
        </div>

        {/* Status */}
        <div className="glass-card rounded-2xl px-4 py-3 flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            state === 'running' ? 'bg-primary animate-pulse' : state === 'uploaded' ? 'bg-amber-400' : 'bg-muted-foreground/40'
          }`} />
          <span className="text-xs font-medium text-muted-foreground">
            {state === 'running' ? t('running') : state === 'uploaded' ? t('ready') : t('waiting')}
          </span>
        </div>

        {/* Logs */}
        <LogViewer logs={logs} />

        {/* Credit */}
        <div className="text-center py-2">
          <p className="text-[11px] text-muted-foreground/60">
            {t('credit')}{' '}
            <a
              href="https://iamalparsyys-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/70 hover:text-primary transition-colors font-medium"
            >
              Muhammad Ilham Alparsy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
