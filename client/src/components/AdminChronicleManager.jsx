import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { IMAGES, portfolioData } from '../data/portfolioData';
import { EDITORIAL_EASE, MotionButton } from './MotionPrimitives';

const BUILTIN_GALLERY = [
  IMAGES.alexandria,
  IMAGES.portrait,
  IMAGES.podcast2,
  IMAGES.office,
  IMAGES.tv,
  IMAGES.mashrabia,
  IMAGES.podcast1,
  IMAGES.press,
  IMAGES.storytelling,
  IMAGES.interview,
  IMAGES.gaheda,
  IMAGES.wazir,
  IMAGES.reflection,
  IMAGES.archive,
];

const QUICK_LINK_LABELS = [
  { ar: 'شاهد الفيديو', en: 'Watch Video' },
  { ar: 'اقرأ الخبر', en: 'Read News' },
  { ar: 'استمع للبودكاست', en: 'Listen Now' },
  { ar: 'فتح الرابط', en: 'Open Link' },
];

const COPY = {
  editConfigBtn: { ar: 'تعديل العناوين والأقسام', en: 'Edit Headings & Tabs' },
  addNew: { ar: 'إضافة كارت / لينك جديد', en: 'Add Card / Link' },
  refresh: { ar: 'تحديث', en: 'Refresh' },
  searchPlaceholder: {
    ar: 'ابحث بالعنوان، الوصف، أو الرابط...',
    en: 'Search by title, caption, or link...',
  },
  allFilter: { ar: 'الكل', en: 'All' },
  visibleBadge: { ar: 'ظاهر', en: 'Visible' },
  hiddenBadge: { ar: 'مخفي', en: 'Hidden' },
  noLink: { ar: 'بدون رابط حالياً', en: 'No link attached' },
  editBtn: { ar: 'تعديل / لينك', en: 'Edit / Link' },
  hideBtn: { ar: 'إخفاء', en: 'Hide' },
  showBtn: { ar: 'إظهار', en: 'Show' },
  deleteBtn: { ar: 'حذف', en: 'Delete' },
  confirmDelete: { ar: 'تأكيد الحذف؟', en: 'Confirm delete?' },
  cancel: { ar: 'إلغاء', en: 'Cancel' },
  modalAddTitle: { ar: 'إضافة كارت جديد في الرئيسية', en: 'Add New Home Card' },
  modalEditTitle: { ar: 'تعديل الكارت والرابط', en: 'Edit Card & Link' },
  linkUrlLabel: { ar: 'الرابط الخارجي (يوتيوب، خبر، مقال، بوست...)', en: 'External Link (YouTube, Article, Post...)' },
  linkUrlPlaceholder: { ar: 'https://youtu.be/... أو https://...', en: 'https://...' },
  useYtThumb: { ar: 'استخدام صورة الفيديو من يوتيوب تلقائياً', en: 'Use YouTube Video Thumbnail' },
  linkTextLabel: { ar: 'نص زر الرابط (اختياري)', en: 'Link Button Label (Optional)' },
  linkTextPlaceholder: { ar: 'مثال: شاهد الفيديو أو اقرأ الخبر', en: 'e.g. Watch Video' },
  titleArLabel: { ar: 'العنوان بالعربي', en: 'Title (Arabic)' },
  titleEnLabel: { ar: 'العنوان بالإنجليزي (اختياري)', en: 'Title (English - Optional)' },
  captionArLabel: { ar: 'الوصف بالعربي', en: 'Caption (Arabic)' },
  captionEnLabel: { ar: 'الوصف بالإنجليزي (اختياري)', en: 'Caption (English - Optional)' },
  categoryLabel: { ar: 'التصنيف (التبويب)', en: 'Category Tab' },
  imageLabel: { ar: 'صورة الكارت', en: 'Card Image' },
  uploadImage: { ar: 'رفع صورة من الجهاز', en: 'Upload from Device' },
  imageUrlPlaceholder: { ar: 'أو الصق رابط الصورة هنا (/images/... أو https://...)', en: 'Or paste image URL...' },
  pickBuiltIn: { ar: 'أو اختر من صور الموقع الجاهزة:', en: 'Or pick from built-in photos:' },
  positionLabel: { ar: 'موضع الصورة', en: 'Image Framing' },
  posTop: { ar: 'أعلى (مناسب للبورتريه)', en: 'Top (Best for portraits)' },
  posCenter: { ar: 'المنتصف', en: 'Center' },
  posBottom: { ar: 'أسفل', en: 'Bottom' },
  orderLabel: { ar: 'رقم الترتيب', en: 'Display Order' },
  isVisibleLabel: { ar: 'إظهار الكارت في الصفحة الرئيسية', en: 'Show card on Home Page' },
  saveBtn: { ar: 'حفظ التعديلات', en: 'Save Card' },
  savingBtn: { ar: 'جارٍ الحفظ...', en: 'Saving...' },
  emptyState: { ar: 'لا توجد كروت مطابقة', en: 'No matching cards found' },
  // Section & Tabs Config Modal
  configModalTitle: { ar: 'إعدادات القسم والتبويبات في الرئيسية', en: 'Section Headings & Tabs Settings' },
  sectionTextsTitle: { ar: 'نصوص عنوان القسم', en: 'Section Heading Texts' },
  kickerArLabel: { ar: 'العنوان الفرعي الصغير (عربي)', en: 'Kicker (Arabic)' },
  kickerEnLabel: { ar: 'العنوان الفرعي (إنجليزي - اختياري)', en: 'Kicker (English - Optional)' },
  secTitleArLabel: { ar: 'العنوان الرئيسي للقسم (عربي)', en: 'Section Title (Arabic)' },
  secTitleEnLabel: { ar: 'العنوان الرئيسي (إنجليزي - اختياري)', en: 'Section Title (English - Optional)' },
  leadArLabel: { ar: 'الوصف أسفل العنوان (عربي)', en: 'Description (Arabic)' },
  leadEnLabel: { ar: 'الوصف (إنجليزي - اختياري)', en: 'Description (English - Optional)' },
  showMoreArLabel: { ar: 'نص زر عرض الكل', en: 'View All Button Label' },
  showLessArLabel: { ar: 'نص زر تقليص العرض', en: 'Show Less Button Label' },
  tabsManageTitle: { ar: 'الأقسام / التبويبات الظاهرة في الصفحة الرئيسية', en: 'Category Tabs on Home Page' },
  mainAllBadge: { ar: 'التبويب الرئيسي (يعرض الكل)', en: 'Main Tab (Shows All)' },
  tabArPlaceholder: { ar: 'اسم التبويب بالعربي', en: 'Arabic tab name' },
  tabEnPlaceholder: { ar: 'الاسم بالإنجليزي (اختياري)', en: 'English name (optional)' },
  addTabTitle: { ar: 'إضافة قسم / تبويب جديد', en: 'Add New Tab / Section' },
  addTabBtn: { ar: 'إضافة التبويب', en: 'Add Tab' },
  saveConfigBtn: { ar: 'حفظ العناوين والأقسام', en: 'Save Settings' },
  deleteTabNote: {
    ar: 'عند حذف أي تبويب، تنتقل الكروت المرتبطة به تلقائياً إلى التبويب الرئيسي ولن يتم حذفها.',
    en: 'Deleting a tab moves its cards automatically to the main tab without deleting them.',
  },
};

function extractYouTubeId(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.split('/').filter(Boolean)[0] || null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return v;
      const parts = parsed.pathname.split('/').filter(Boolean);
      const idx = parts.findIndex((p) => p === 'shorts' || p === 'embed' || p === 'live');
      if (idx !== -1 && parts[idx + 1]) return parts[idx + 1];
    }
  } catch {
    return null;
  }
  return null;
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format.'));
      img.onload = () => {
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

const EMPTY_FORM = {
  id: null,
  titleAr: '',
  titleEn: '',
  captionAr: '',
  captionEn: '',
  category: 'all',
  src: '/images/walid-portrait.jpg',
  position: 'object-top',
  linkUrl: '',
  linkLabelAr: '',
  linkLabelEn: '',
  order: 0,
  isVisible: true,
};

export default function AdminChronicleManager({ adminKey, onCountChange }) {
  const { t } = useApp();
  const { album } = portfolioData;

  const [config, setConfig] = useState({
    kicker: album.kicker,
    title: album.title,
    lead: album.lead,
    showMore: album.showMore,
    showLess: album.showLess,
    categories: album.categories,
  });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all_admin');
  const [searchQuery, setSearchQuery] = useState('');

  // Card modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyId, setBusyId] = useState(null);

  // Section headings & categories modal state
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [configForm, setConfigForm] = useState(null);
  const [newTabAr, setNewTabAr] = useState('');
  const [newTabEn, setNewTabEn] = useState('');
  const [savingConfig, setSavingConfig] = useState(false);
  const [configError, setConfigError] = useState('');

  const fetchItems = useCallback(async () => {
    if (!adminKey) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/chronicle', {
        headers: { 'x-admin-key': adminKey },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to load home cards');
      if (data.config) setConfig(data.config);
      const loaded = Array.isArray(data.items) ? data.items : [];
      setItems(loaded);
      onCountChange?.(loaded.length);
    } catch (err) {
      setError(err.message || 'Failed to load home cards');
    } finally {
      setLoading(false);
    }
  }, [adminKey, onCountChange]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const getCategoryLabel = (catKey) => {
    const found = config.categories.find((c) => c.key === catKey);
    return found ? t(found.label) : catKey;
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== 'all_admin' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        (item.title?.ar || '').toLowerCase().includes(q) ||
        (item.title?.en || '').toLowerCase().includes(q) ||
        (item.caption?.ar || '').toLowerCase().includes(q) ||
        (item.linkUrl || '').toLowerCase().includes(q)
      );
    });
  }, [items, categoryFilter, searchQuery]);

  const openAddModal = () => {
    const minOrder = items.reduce((min, it) => Math.min(min, it.order ?? 0), 1);
    setForm({
      ...EMPTY_FORM,
      category: categoryFilter !== 'all_admin' ? categoryFilter : 'all',
      order: minOrder - 1,
    });
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setForm({
      id: item.id,
      titleAr: item.title?.ar || '',
      titleEn: item.title?.en || '',
      captionAr: item.caption?.ar || '',
      captionEn: item.caption?.en || '',
      category: config.categories.some((c) => c.key === item.category) ? item.category : 'all',
      src: item.src || '',
      position: item.position || 'object-top',
      linkUrl: item.linkUrl || '',
      linkLabelAr: item.linkLabel?.ar || '',
      linkLabelEn: item.linkLabel?.en || '',
      order: item.order ?? 0,
      isVisible: item.isVisible !== false,
    });
    setFormError('');
    setModalOpen(true);
  };

  const openConfigModal = () => {
    setConfigForm({
      kicker: { ar: config.kicker?.ar || '', en: config.kicker?.en || '' },
      title: { ar: config.title?.ar || '', en: config.title?.en || '' },
      lead: { ar: config.lead?.ar || '', en: config.lead?.en || '' },
      showMore: { ar: config.showMore?.ar || '', en: config.showMore?.en || '' },
      showLess: { ar: config.showLess?.ar || '', en: config.showLess?.en || '' },
      categories: config.categories.map((cat) => ({
        key: cat.key,
        label: { ar: cat.label?.ar || '', en: cat.label?.en || '' },
      })),
    });
    setNewTabAr('');
    setNewTabEn('');
    setConfigError('');
    setConfigModalOpen(true);
  };

  const handleAddTab = () => {
    const ar = newTabAr.trim();
    if (!ar) return;
    const en = newTabEn.trim() || ar;
    const key = `tab_${Date.now().toString(36)}`;
    setConfigForm((prev) => ({
      ...prev,
      categories: [...prev.categories, { key, label: { ar, en } }],
    }));
    setNewTabAr('');
    setNewTabEn('');
  };

  const handleUpdateTabLabel = (idx, langKey, val) => {
    setConfigForm((prev) => ({
      ...prev,
      categories: prev.categories.map((cat, i) =>
        i === idx ? { ...cat, label: { ...cat.label, [langKey]: val } } : cat
      ),
    }));
  };

  const handleMoveTab = (idx, dir) => {
    setConfigForm((prev) => {
      const targetIdx = idx + dir;
      if (targetIdx < 0 || targetIdx >= prev.categories.length) return prev;
      if (prev.categories[idx].key === 'all' || prev.categories[targetIdx].key === 'all') return prev;
      const next = [...prev.categories];
      [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
      return { ...prev, categories: next };
    });
  };

  const handleDeleteTab = (idx) => {
    setConfigForm((prev) => {
      if (prev.categories[idx]?.key === 'all') return prev;
      return {
        ...prev,
        categories: prev.categories.filter((_, i) => i !== idx),
      };
    });
  };

  const handleSaveConfig = async (e) => {
    e.preventDefault();
    if (!configForm) return;
    setSavingConfig(true);
    setConfigError('');
    try {
      const res = await fetch('/api/chronicle', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify(configForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to save section settings');

      if (data.config) {
        setConfig(data.config);
        setCategoryFilter((prev) =>
          prev === 'all_admin' || data.config.categories.some((c) => c.key === prev)
            ? prev
            : 'all_admin'
        );
      }
      await fetchItems();
      setConfigModalOpen(false);
    } catch (err) {
      setConfigError(err.message || 'Failed to save section settings');
    } finally {
      setSavingConfig(false);
    }
  };

  const ytVideoId = useMemo(() => extractYouTubeId(form.linkUrl), [form.linkUrl]);

  const handleApplyYoutubeThumb = () => {
    if (!ytVideoId) return;
    setForm((prev) => ({
      ...prev,
      src: `https://img.youtube.com/vi/${ytVideoId}/hqdefault.jpg`,
      position: 'object-center',
    }));
  };

  const handleLinkUrlChange = (val) => {
    const maybeYt = extractYouTubeId(val);
    setForm((prev) => {
      const shouldAutoThumb =
        maybeYt && (!prev.src || prev.src === EMPTY_FORM.src);
      return {
        ...prev,
        linkUrl: val,
        ...(shouldAutoThumb
          ? {
              src: `https://img.youtube.com/vi/${maybeYt}/hqdefault.jpg`,
              position: 'object-center',
            }
          : {}),
      };
    });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError('');
    try {
      const compressed = await compressImageFile(file);
      setForm((prev) => ({ ...prev, src: compressed }));
    } catch (err) {
      setFormError(err.message || 'Could not process image');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError('');

    const payload = {
      ...(form.id ? { id: form.id } : {}),
      title: { ar: form.titleAr, en: form.titleEn },
      caption: { ar: form.captionAr, en: form.captionEn },
      category: form.category,
      src: form.src,
      position: form.position,
      linkUrl: form.linkUrl,
      linkLabel: { ar: form.linkLabelAr, en: form.linkLabelEn },
      order: Number(form.order) || 0,
      isVisible: form.isVisible,
    };

    try {
      const res = await fetch('/api/chronicle', {
        method: form.id ? 'PATCH' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to save card');

      await fetchItems();
      setModalOpen(false);
    } catch (err) {
      setFormError(err.message || 'Failed to save card');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleVisible = async (item) => {
    setBusyId(item.id);
    setError('');
    try {
      const res = await fetch('/api/chronicle', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify({ id: item.id, isVisible: !item.isVisible }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to update visibility');
      setItems((prev) => prev.map((it) => (it.id === item.id ? data.item : it)));
    } catch (err) {
      setError(err.message || 'Failed to update visibility');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id) => {
    setBusyId(id);
    setError('');
    try {
      const res = await fetch(`/api/chronicle?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to delete card');
      const next = items.filter((it) => it.id !== id);
      setItems(next);
      onCountChange?.(next.length);
      setConfirmDeleteId(null);
    } catch (err) {
      setError(err.message || 'Failed to delete card');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <div className="p-4 rounded bg-crimson/10 border border-crimson/35 font-body text-body-sm text-crimson dark:text-[#FFEDEB]">
          {error}
        </div>
      )}

      {/* Current Section Headings Summary Bar */}
      <div className="p-4 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
              {t(config.kicker)}
            </span>
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">•</span>
            <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
              {t(config.title)}
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
            {t(config.lead)}
          </p>
        </div>

        <MotionButton
          type="button"
          onClick={openConfigModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink bg-light-surface-variant/50 dark:bg-dark-background font-label text-label-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            tune
          </span>
          <span>{t(COPY.editConfigBtn)}</span>
        </MotionButton>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <span
              className="material-symbols-outlined text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(COPY.searchPlaceholder)}
              className="w-full ps-10 pe-4 py-2.5 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
            />
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline">
            <button
              type="button"
              onClick={() => setCategoryFilter('all_admin')}
              className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors ${
                categoryFilter === 'all_admin'
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              {t(COPY.allFilter)} ({items.length})
            </button>
            {config.categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategoryFilter(cat.key)}
                className={`px-3 py-1.5 rounded font-label text-label-sm transition-colors ${
                  categoryFilter === cat.key
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <MotionButton
            type="button"
            onClick={fetchItems}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:border-light-primary dark:hover:border-dark-primary"
          >
            <span className={`material-symbols-outlined text-[18px] ${loading ? 'animate-spin' : ''}`}>
              refresh
            </span>
            <span>{t(COPY.refresh)}</span>
          </MotionButton>

          <MotionButton
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm shadow-sm hover:opacity-90"
          >
            <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
              add_link
            </span>
            <span>{t(COPY.addNew)}</span>
          </MotionButton>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-12 text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-[40px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            photo_library
          </span>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t(COPY.emptyState)}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const isBusy = busyId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-lg bg-light-surface dark:bg-dark-surface border overflow-hidden flex flex-col justify-between transition-colors ${
                  item.isVisible
                    ? 'border-light-outline dark:border-dark-outline'
                    : 'border-amber-500/40 opacity-75'
                }`}
              >
                <div>
                  <div className="relative aspect-[4/2.8] bg-dark-surface overflow-hidden">
                    <img
                      src={item.src}
                      alt={t(item.title)}
                      className={`w-full h-full object-cover ${item.position || 'object-top'}`}
                    />
                    <div className="absolute top-2.5 start-2.5 flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-[#14100D]/80 text-dark-primary border border-dark-primary/40 font-label text-[11px]">
                        {getCategoryLabel(item.category)}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-label text-[11px] border ${
                          item.isVisible
                            ? 'bg-emerald-950/80 text-emerald-200 border-emerald-400/40'
                            : 'bg-amber-950/85 text-amber-200 border-amber-400/40'
                        }`}
                      >
                        {item.isVisible ? t(COPY.visibleBadge) : t(COPY.hiddenBadge)}
                      </span>
                    </div>
                    <span
                      dir="ltr"
                      className="absolute top-2.5 end-2.5 px-2 py-0.5 rounded bg-[#14100D]/80 text-[#F2E2D9] font-label text-[11px] tabular-nums"
                    >
                      #{item.order}
                    </span>
                  </div>

                  <div className="p-4 flex flex-col gap-1.5">
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface line-clamp-1">
                      {t(item.title)}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                      {t(item.caption)}
                    </p>

                    <div className="pt-1.5">
                      {item.linkUrl ? (
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-label text-[12px] text-light-primary-ink dark:text-dark-primary-ink hover:underline max-w-full"
                        >
                          <span className="material-symbols-outlined text-[15px] shrink-0">
                            link
                          </span>
                          <span className="truncate" dir="ltr">
                            {item.linkUrl}
                          </span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          <span className="material-symbols-outlined text-[14px]">link_off</span>
                          {t(COPY.noLink)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-4 py-3 border-t border-light-outline dark:border-dark-outline bg-light-surface-variant/30 dark:bg-dark-background/40 flex flex-col gap-2">
                  {confirmDeleteId === item.id ? (
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[12px] text-crimson dark:text-[#FF8A80]">
                        {t(COPY.confirmDelete)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDelete(item.id)}
                          className="px-2.5 py-1 rounded bg-crimson text-on-crimson font-label text-[12px]"
                        >
                          {t(COPY.deleteBtn)}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1 rounded border border-light-outline dark:border-dark-outline font-label text-[12px]"
                        >
                          {t(COPY.cancel)}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-light-primary/60 dark:border-dark-primary/60 text-light-primary-ink dark:text-dark-primary-ink font-label text-[12px] hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                      >
                        <span className="material-symbols-outlined text-[15px]">edit</span>
                        <span>{t(COPY.editBtn)}</span>
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggleVisible(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-[12px] hover:border-light-primary dark:hover:border-dark-primary"
                        >
                          <span className="material-symbols-outlined text-[15px]">
                            {item.isVisible ? 'visibility_off' : 'visibility'}
                          </span>
                          <span>{item.isVisible ? t(COPY.hideBtn) : t(COPY.showBtn)}</span>
                        </button>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(item.id)}
                          aria-label={t(COPY.deleteBtn)}
                          className="inline-flex items-center justify-center p-1.5 rounded border border-crimson/35 text-crimson dark:text-[#FF8A80] hover:bg-crimson/10"
                        >
                          <span className="material-symbols-outlined text-[16px]">delete</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Section Headings & Category Tabs Modal */}
      <AnimatePresence>
        {configModalOpen && configForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setConfigModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#14100D]/80 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto flex items-start justify-center"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl my-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-2xl overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-light-outline dark:border-dark-outline flex items-center justify-between gap-3">
                <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {t(COPY.configModalTitle)}
                </h2>
                <button
                  type="button"
                  onClick={() => setConfigModalOpen(false)}
                  className="w-9 h-9 rounded border border-light-outline dark:border-dark-outline flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary"
                >
                  <span className="material-symbols-outlined text-title-md">close</span>
                </button>
              </div>

              <form onSubmit={handleSaveConfig} className="p-5 sm:p-6 flex flex-col gap-6">
                {configError && (
                  <div className="p-3 rounded bg-crimson/10 border border-crimson/35 font-body text-body-sm text-crimson dark:text-[#FFEDEB]">
                    {configError}
                  </div>
                )}

                {/* Section Heading Texts */}
                <div className="flex flex-col gap-4">
                  <h3 className="font-label text-label-lg text-light-primary-ink dark:text-dark-primary-ink">
                    {t(COPY.sectionTextsTitle)}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[12px] text-light-on-surface dark:text-dark-on-surface">
                        {t(COPY.kickerArLabel)} <span className="text-crimson">*</span>
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={configForm.kicker.ar}
                        onChange={(e) =>
                          setConfigForm((p) => ({ ...p, kicker: { ...p.kicker, ar: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t(COPY.kickerEnLabel)}
                      </span>
                      <input
                        type="text"
                        dir="ltr"
                        maxLength={120}
                        value={configForm.kicker.en}
                        onChange={(e) =>
                          setConfigForm((p) => ({ ...p, kicker: { ...p.kicker, en: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[12px] text-light-on-surface dark:text-dark-on-surface">
                        {t(COPY.secTitleArLabel)} <span className="text-crimson">*</span>
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={configForm.title.ar}
                        onChange={(e) =>
                          setConfigForm((p) => ({ ...p, title: { ...p.title, ar: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t(COPY.secTitleEnLabel)}
                      </span>
                      <input
                        type="text"
                        dir="ltr"
                        maxLength={120}
                        value={configForm.title.en}
                        onChange={(e) =>
                          setConfigForm((p) => ({ ...p, title: { ...p.title, en: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[12px] text-light-on-surface dark:text-dark-on-surface">
                        {t(COPY.leadArLabel)} <span className="text-crimson">*</span>
                      </span>
                      <textarea
                        rows={2}
                        required
                        maxLength={400}
                        value={configForm.lead.ar}
                        onChange={(e) =>
                          setConfigForm((p) => ({ ...p, lead: { ...p.lead, ar: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t(COPY.leadEnLabel)}
                      </span>
                      <textarea
                        rows={2}
                        dir="ltr"
                        maxLength={400}
                        value={configForm.lead.en}
                        onChange={(e) =>
                          setConfigForm((p) => ({ ...p, lead: { ...p.lead, en: e.target.value } }))
                        }
                        className="w-full px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[12px] text-light-on-surface dark:text-dark-on-surface">
                        {t(COPY.showMoreArLabel)}
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        value={configForm.showMore.ar}
                        onChange={(e) =>
                          setConfigForm((p) => ({
                            ...p,
                            showMore: { ...p.showMore, ar: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[12px] text-light-on-surface dark:text-dark-on-surface">
                        {t(COPY.showLessArLabel)}
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={60}
                        value={configForm.showLess.ar}
                        onChange={(e) =>
                          setConfigForm((p) => ({
                            ...p,
                            showLess: { ...p.showLess, ar: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                    </label>
                  </div>
                </div>

                {/* Category Tabs Manager */}
                <div className="pt-4 border-t border-light-outline dark:border-dark-outline flex flex-col gap-3">
                  <h3 className="font-label text-label-lg text-light-primary-ink dark:text-dark-primary-ink">
                    {t(COPY.tabsManageTitle)}
                  </h3>

                  <div className="flex flex-col gap-2.5">
                    {configForm.categories.map((cat, idx) => {
                      const isMainAll = cat.key === 'all';
                      return (
                        <div
                          key={cat.key}
                          className="p-3 rounded-lg bg-light-surface-variant/45 dark:bg-dark-background/70 border border-light-outline dark:border-dark-outline flex flex-col sm:flex-row sm:items-center gap-2.5"
                        >
                          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="text"
                              required
                              maxLength={60}
                              value={cat.label.ar}
                              onChange={(e) => handleUpdateTabLabel(idx, 'ar', e.target.value)}
                              placeholder={t(COPY.tabArPlaceholder)}
                              className="w-full px-3 py-2 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-body text-body-sm"
                            />
                            <input
                              type="text"
                              dir="ltr"
                              maxLength={60}
                              value={cat.label.en}
                              onChange={(e) => handleUpdateTabLabel(idx, 'en', e.target.value)}
                              placeholder={t(COPY.tabEnPlaceholder)}
                              className="w-full px-3 py-2 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-body text-body-sm"
                            />
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-1.5 shrink-0">
                            {isMainAll ? (
                              <span className="px-2.5 py-1 rounded bg-light-primary/15 dark:bg-dark-primary/15 text-light-primary-ink dark:text-dark-primary-ink font-label text-[11px]">
                                {t(COPY.mainAllBadge)}
                              </span>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  disabled={idx <= 1}
                                  onClick={() => handleMoveTab(idx, -1)}
                                  className="w-8 h-8 rounded border border-light-outline dark:border-dark-outline flex items-center justify-center disabled:opacity-40 hover:border-light-primary dark:hover:border-dark-primary"
                                  title="Move up"
                                >
                                  <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={idx >= configForm.categories.length - 1}
                                  onClick={() => handleMoveTab(idx, 1)}
                                  className="w-8 h-8 rounded border border-light-outline dark:border-dark-outline flex items-center justify-center disabled:opacity-40 hover:border-light-primary dark:hover:border-dark-primary"
                                  title="Move down"
                                >
                                  <span className="material-symbols-outlined text-[16px]">arrow_downward</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteTab(idx)}
                                  className="w-8 h-8 rounded border border-crimson/35 text-crimson dark:text-[#FF8A80] flex items-center justify-center hover:bg-crimson/10"
                                  title={t(COPY.deleteBtn)}
                                >
                                  <span className="material-symbols-outlined text-[16px]">delete</span>
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Add New Tab Row */}
                  <div className="p-3.5 rounded-lg border border-dashed border-light-primary/60 dark:border-dark-primary/60 bg-light-surface-variant/25 dark:bg-dark-background/40 flex flex-col gap-2.5">
                    <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                      {t(COPY.addTabTitle)}
                    </span>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        maxLength={60}
                        value={newTabAr}
                        onChange={(e) => setNewTabAr(e.target.value)}
                        placeholder={t(COPY.tabArPlaceholder)}
                        className="flex-1 px-3 py-2 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                      <input
                        type="text"
                        dir="ltr"
                        maxLength={60}
                        value={newTabEn}
                        onChange={(e) => setNewTabEn(e.target.value)}
                        placeholder={t(COPY.tabEnPlaceholder)}
                        className="flex-1 px-3 py-2 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-body text-body-sm"
                      />
                      <button
                        type="button"
                        disabled={!newTabAr.trim() || configForm.categories.length >= 12}
                        onClick={handleAddTab}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm disabled:opacity-50 shrink-0"
                      >
                        <span className="material-symbols-outlined text-[18px]">add</span>
                        <span>{t(COPY.addTabBtn)}</span>
                      </button>
                    </div>
                  </div>

                  <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t(COPY.deleteTabNote)}
                  </p>
                </div>

                <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setConfigModalOpen(false)}
                    className="px-4 py-2.5 rounded border border-light-outline dark:border-dark-outline font-label text-label-sm"
                  >
                    {t(COPY.cancel)}
                  </button>
                  <MotionButton
                    type="submit"
                    disabled={savingConfig}
                    className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm hover:opacity-90 disabled:opacity-60"
                  >
                    <span className="material-symbols-outlined text-[18px]">save</span>
                    <span>{savingConfig ? t(COPY.savingBtn) : t(COPY.saveConfigBtn)}</span>
                  </MotionButton>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add / Edit Card Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#14100D]/80 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto flex items-start justify-center"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl my-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-2xl overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-light-outline dark:border-dark-outline flex items-center justify-between gap-3">
                <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {form.id ? t(COPY.modalEditTitle) : t(COPY.modalAddTitle)}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-9 h-9 rounded border border-light-outline dark:border-dark-outline flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary"
                >
                  <span className="material-symbols-outlined text-title-md">close</span>
                </button>
              </div>

              <form onSubmit={handleSave} className="p-5 sm:p-6 flex flex-col gap-5">
                {formError && (
                  <div className="p-3 rounded bg-crimson/10 border border-crimson/35 font-body text-body-sm text-crimson dark:text-[#FFEDEB]">
                    {formError}
                  </div>
                )}

                {/* Link URL + Label */}
                <div className="p-4 rounded-lg bg-light-surface-variant/45 dark:bg-dark-background/70 border border-light-outline dark:border-dark-outline flex flex-col gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                      {t(COPY.linkUrlLabel)}
                    </span>
                    <input
                      type="url"
                      dir="ltr"
                      value={form.linkUrl}
                      onChange={(e) => handleLinkUrlChange(e.target.value)}
                      placeholder={t(COPY.linkUrlPlaceholder)}
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                    />
                  </label>

                  {ytVideoId && (
                    <button
                      type="button"
                      onClick={handleApplyYoutubeThumb}
                      className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-crimson/10 border border-crimson/35 text-crimson dark:text-[#FFEDEB] font-label text-[12px] hover:bg-crimson/20"
                    >
                      <span className="material-symbols-outlined text-[16px]">smart_display</span>
                      {t(COPY.useYtThumb)}
                    </button>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {t(COPY.linkTextLabel)}
                      </span>
                      <input
                        type="text"
                        maxLength={80}
                        value={form.linkLabelAr}
                        onChange={(e) => setForm((p) => ({ ...p, linkLabelAr: e.target.value }))}
                        placeholder={t(COPY.linkTextPlaceholder)}
                        className="w-full px-3 py-2 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                      />
                    </label>
                    <div className="flex flex-col gap-1.5 justify-end">
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_LINK_LABELS.map((preset) => (
                          <button
                            key={preset.ar}
                            type="button"
                            onClick={() =>
                              setForm((p) => ({
                                ...p,
                                linkLabelAr: preset.ar,
                                linkLabelEn: preset.en,
                              }))
                            }
                            className="px-2.5 py-1 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary"
                          >
                            {t(preset)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Titles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      {t(COPY.titleArLabel)} <span className="text-crimson">*</span>
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={180}
                      value={form.titleAr}
                      onChange={(e) => setForm((p) => ({ ...p, titleAr: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t(COPY.titleEnLabel)}
                    </span>
                    <input
                      type="text"
                      dir="ltr"
                      maxLength={180}
                      value={form.titleEn}
                      onChange={(e) => setForm((p) => ({ ...p, titleEn: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                    />
                  </label>
                </div>

                {/* Category + Order */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="sm:col-span-2 flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      {t(COPY.categoryLabel)}
                    </span>
                    <select
                      value={form.category}
                      onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                    >
                      {config.categories.map((cat) => (
                        <option key={cat.key} value={cat.key}>
                          {t(cat.label)}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      {t(COPY.orderLabel)}
                    </span>
                    <input
                      type="number"
                      value={form.order}
                      onChange={(e) => setForm((p) => ({ ...p, order: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                    />
                  </label>
                </div>

                {/* Image Picker & Preview */}
                <div className="flex flex-col gap-3">
                  <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                    {t(COPY.imageLabel)} <span className="text-crimson">*</span>
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                    <div className="sm:col-span-4 aspect-[4/3] rounded-md overflow-hidden border border-light-outline dark:border-dark-outline bg-dark-surface">
                      {form.src && (
                        <img
                          src={form.src}
                          alt="Preview"
                          className={`w-full h-full object-cover ${form.position}`}
                        />
                      )}
                    </div>

                    <div className="sm:col-span-8 flex flex-col gap-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink font-label text-label-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant">
                          <span className="material-symbols-outlined text-[18px]">upload</span>
                          <span>{t(COPY.uploadImage)}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="sr-only"
                          />
                        </label>

                        <select
                          aria-label={t(COPY.positionLabel)}
                          value={form.position}
                          onChange={(e) => setForm((p) => ({ ...p, position: e.target.value }))}
                          className="px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-sm"
                        >
                          <option value="object-top">{t(COPY.posTop)}</option>
                          <option value="object-center">{t(COPY.posCenter)}</option>
                          <option value="object-bottom">{t(COPY.posBottom)}</option>
                        </select>
                      </div>

                      <input
                        type="text"
                        required
                        dir="ltr"
                        value={form.src}
                        onChange={(e) => setForm((p) => ({ ...p, src: e.target.value }))}
                        placeholder={t(COPY.imageUrlPlaceholder)}
                        className="w-full px-3 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-[13px] focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Built-in Gallery Strip */}
                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t(COPY.pickBuiltIn)}
                    </span>
                    <div className="flex items-center gap-2 overflow-x-auto pb-1">
                      {BUILTIN_GALLERY.map((imgPath) => (
                        <button
                          key={imgPath}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, src: imgPath }))}
                          className={`w-12 h-12 rounded overflow-hidden shrink-0 border-2 transition-all ${
                            form.src === imgPath
                              ? 'border-light-primary dark:border-dark-primary scale-105'
                              : 'border-transparent opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img src={imgPath} alt="" className="w-full h-full object-cover object-top" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Captions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      {t(COPY.captionArLabel)} <span className="text-crimson">*</span>
                    </span>
                    <textarea
                      rows={3}
                      required
                      maxLength={600}
                      value={form.captionAr}
                      onChange={(e) => setForm((p) => ({ ...p, captionAr: e.target.value }))}
                      className="w-full px-3.5 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t(COPY.captionEnLabel)}
                    </span>
                    <textarea
                      rows={3}
                      dir="ltr"
                      maxLength={600}
                      value={form.captionEn}
                      onChange={(e) => setForm((p) => ({ ...p, captionEn: e.target.value }))}
                      className="w-full px-3.5 py-2 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                    />
                  </label>
                </div>

                {/* Visibility + Submit */}
                <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-4">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isVisible}
                      onChange={(e) => setForm((p) => ({ ...p, isVisible: e.target.checked }))}
                      className="rounded border-light-outline dark:border-dark-outline text-light-primary focus:ring-light-primary"
                    />
                    <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                      {t(COPY.isVisibleLabel)}
                    </span>
                  </label>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-4 py-2.5 rounded border border-light-outline dark:border-dark-outline font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                    >
                      {t(COPY.cancel)}
                    </button>
                    <MotionButton
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm hover:opacity-90 disabled:opacity-60"
                    >
                      <span className="material-symbols-outlined text-[18px]">save</span>
                      <span>{saving ? t(COPY.savingBtn) : t(COPY.saveBtn)}</span>
                    </MotionButton>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
