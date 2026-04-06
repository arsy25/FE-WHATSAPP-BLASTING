import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type Lang = 'id' | 'en' | 'zh' | 'ja' | 'ar' | 'ko';

export const LANG_LABELS: Record<Lang, string> = {
  id: '🇮🇩 ID',
  en: '🇬🇧 EN',
  zh: '🇨🇳 中文',
  ja: '🇯🇵 日本',
  ar: '🇸🇦 عربي',
  ko: '🇰🇷 한국',
};

const translations: Record<Lang, Record<string, string>> = {
  id: {
    title: 'WA Sender',
    subtitle: 'Kirim pesan WhatsApp otomatis via CSV',
    upload: 'Upload CSV',
    uploadHint: 'Drag & drop atau klik untuk pilih file',
    changeFile: 'Klik untuk ganti file',
    uploading: 'Mengupload...',
    start: 'START',
    stop: 'STOP',
    running: 'Sedang berjalan...',
    ready: 'Siap kirim',
    waiting: 'Menunggu CSV',
    liveLog: 'Live Log',
    noLogs: 'Belum ada log...',
    uploadSuccess: 'File berhasil diupload',
    uploadFail: 'Gagal upload',
    startFail: 'Gagal start',
    stopFail: 'Gagal stop',
    credit: 'oleh',
    uploadImage: 'Upload Gambar (Opsional)',
    imageHint: 'JPG, PNG, GIF, WebP',
    imageOptional: 'Gambar akan dikirim ke semua kontak',
    imageUploadSuccess: 'Gambar berhasil diupload',
    imageUploadFail: 'Gagal upload gambar',
    imageRemoved: 'Gambar dihapus',
  },
  en: {
    title: 'WA Sender',
    subtitle: 'Send WhatsApp messages automatically via CSV',
    upload: 'Upload CSV',
    uploadHint: 'Drag & drop or click to select file',
    changeFile: 'Click to change file',
    uploading: 'Uploading...',
    start: 'START',
    stop: 'STOP',
    running: 'Running...',
    ready: 'Ready to send',
    waiting: 'Waiting for CSV',
    liveLog: 'Live Log',
    noLogs: 'No logs yet...',
    uploadSuccess: 'File uploaded successfully',
    uploadFail: 'Upload failed',
    startFail: 'Start failed',
    stopFail: 'Stop failed',
    credit: 'by',
    uploadImage: 'Upload Image (Optional)',
    imageHint: 'JPG, PNG, GIF, WebP',
    imageOptional: 'Image will be sent to all contacts',
    imageUploadSuccess: 'Image uploaded successfully',
    imageUploadFail: 'Image upload failed',
    imageRemoved: 'Image removed',
  },
  zh: {
    title: 'WA 发送器',
    subtitle: '通过CSV自动发送WhatsApp消息',
    upload: '上传CSV',
    uploadHint: '拖放或点击选择文件',
    changeFile: '点击更换文件',
    uploading: '上传中...',
    start: '开始',
    stop: '停止',
    running: '运行中...',
    ready: '准备发送',
    waiting: '等待CSV',
    liveLog: '实时日志',
    noLogs: '暂无日志...',
    uploadSuccess: '文件上传成功',
    uploadFail: '上传失败',
    startFail: '启动失败',
    stopFail: '停止失败',
    credit: '作者',
    uploadImage: '上传图片（可选）',
    imageHint: 'JPG、PNG、GIF、WebP',
    imageOptional: '图片将发送给所有联系人',
    imageUploadSuccess: '图片上传成功',
    imageUploadFail: '图片上传失败',
    imageRemoved: '图片已删除',
  },
  ja: {
    title: 'WA センダー',
    subtitle: 'CSVでWhatsAppメッセージを自動送信',
    upload: 'CSVアップロード',
    uploadHint: 'ドラッグ＆ドロップまたはクリック',
    changeFile: 'クリックしてファイルを変更',
    uploading: 'アップロード中...',
    start: '開始',
    stop: '停止',
    running: '実行中...',
    ready: '送信準備完了',
    waiting: 'CSV待ち',
    liveLog: 'ライブログ',
    noLogs: 'ログはまだありません...',
    uploadSuccess: 'ファイルのアップロード成功',
    uploadFail: 'アップロード失敗',
    startFail: '開始失敗',
    stopFail: '停止失敗',
    credit: '作者',
    uploadImage: '画像アップロード（任意）',
    imageHint: 'JPG、PNG、GIF、WebP',
    imageOptional: '画像は全連絡先に送信されます',
    imageUploadSuccess: '画像アップロード成功',
    imageUploadFail: '画像アップロード失敗',
    imageRemoved: '画像を削除しました',
  },
  ar: {
    title: 'مرسل WA',
    subtitle: 'إرسال رسائل واتساب تلقائياً عبر CSV',
    upload: 'رفع CSV',
    uploadHint: 'اسحب وأفلت أو انقر لاختيار ملف',
    changeFile: 'انقر لتغيير الملف',
    uploading: 'جاري الرفع...',
    start: 'بدء',
    stop: 'إيقاف',
    running: 'قيد التشغيل...',
    ready: 'جاهز للإرسال',
    waiting: 'في انتظار CSV',
    liveLog: 'سجل مباشر',
    noLogs: 'لا توجد سجلات بعد...',
    uploadSuccess: 'تم رفع الملف بنجاح',
    uploadFail: 'فشل الرفع',
    startFail: 'فشل البدء',
    stopFail: 'فشل الإيقاف',
    credit: 'بواسطة',
    uploadImage: 'رفع صورة (اختياري)',
    imageHint: 'JPG، PNG، GIF، WebP',
    imageOptional: 'سيتم إرسال الصورة إلى جميع جهات الاتصال',
    imageUploadSuccess: 'تم رفع الصورة بنجاح',
    imageUploadFail: 'فشل رفع الصورة',
    imageRemoved: 'تم حذف الصورة',
  },
  ko: {
    title: 'WA 전송기',
    subtitle: 'CSV를 통해 WhatsApp 메시지 자동 전송',
    upload: 'CSV 업로드',
    uploadHint: '드래그 앤 드롭 또는 클릭하여 파일 선택',
    changeFile: '파일 변경하려면 클릭',
    uploading: '업로드 중...',
    start: '시작',
    stop: '정지',
    running: '실행 중...',
    ready: '전송 준비 완료',
    waiting: 'CSV 대기 중',
    liveLog: '실시간 로그',
    noLogs: '아직 로그가 없습니다...',
    uploadSuccess: '파일 업로드 성공',
    uploadFail: '업로드 실패',
    startFail: '시작 실패',
    stopFail: '정지 실패',
    credit: '제작',
    uploadImage: '이미지 업로드 (선택)',
    imageHint: 'JPG, PNG, GIF, WebP',
    imageOptional: '이미지가 모든 연락처에 전송됩니다',
    imageUploadSuccess: '이미지 업로드 성공',
    imageUploadFail: '이미지 업로드 실패',
    imageRemoved: '이미지 삭제됨',
  },
};

interface LangContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextType>({
  lang: 'id',
  setLang: () => {},
  t: (key) => key,
});

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('wa-sender-lang');
    return (saved as Lang) || 'id';
  });

  const changeLang = useCallback((newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem('wa-sender-lang', newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  }, []);

  const t = useCallback((key: string) => {
    return translations[lang]?.[key] || translations.id[key] || key;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang: changeLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLanguage = () => useContext(LangContext);
