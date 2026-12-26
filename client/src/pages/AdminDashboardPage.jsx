import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import {
  PageTransition,
  Reveal,
  MotionButton,
  EDITORIAL_EASE,
  BUTTON_SPRING,
} from '../components/MotionPrimitives';
import AdminChronicleManager from '../components/AdminChronicleManager';

const STORAGE_KEY = 'walid_admin_key';

const STATUS_META = {
  new: {
    ar: 'جديد',
    en: 'New',
    icon: 'mark_email_unread',
    badgeClass:
      'bg-crimson/15 text-crimson dark:bg-crimson/25 dark:text-[#FFEDEB] border-crimson/35',
  },
  in_review: {
    ar: 'قيد المراجعة',
    en: 'In Review',
    icon: 'pending_actions',
    badgeClass:
      'bg-amber-500/15 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200 border-amber-500/35',
  },
  replied: {
    ar: 'تم الرد',
    en: 'Replied',
    icon: 'task_alt',
    badgeClass:
      'bg-emerald-500/15 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200 border-emerald-500/35',
  },
  archived: {
    ar: 'مؤرشف',
    en: 'Archived',
    icon: 'inventory_2',
    badgeClass:
      'bg-light-surface-variant text-light-on-surface-variant dark:bg-dark-surface-variant dark:text-dark-on-surface-variant border-light-outline dark:border-dark-outline',
  },
};

const COPY = {
  pageTitle: { ar: 'لوحة إدارة الطلبات | اللواء وليد السيسي', en: 'Requests Dashboard | Maj. Gen. Walid El-Sisi' },
  loginKicker: { ar: 'بوابة الإدارة الآمنة', en: 'Secure Admin Console' },
  loginTitle: { ar: 'لوحة إدارة طلبات التواصل', en: 'Contact Requests Dashboard' },
  loginSub: {
    ar: 'أدخل كلمة مرور الإدارة للاطلاع على رسائل الزوار وطلبات الندوات وتحديث حالتها.',
    en: 'Enter the admin password to view visitor inquiries, seminar requests, and update their status.',
  },
  passwordLabel: { ar: 'كلمة مرور الإدارة', en: 'Admin Password' },
  passwordPlaceholder: { ar: 'أدخل كلمة المرور...', en: 'Enter admin password...' },
  loginButton: { ar: 'دخول للوحة الإدارة', en: 'Sign In to Dashboard' },
  loggingIn: { ar: 'جارٍ التحقق...', en: 'Verifying...' },
  wrongPassword: { ar: 'كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى.', en: 'Incorrect password. Please try again.' },
  missingSecretTitle: {
    ar: 'لم يتم إعداد كلمة مرور الإدارة على الخادم بعد',
    en: 'Admin password is not configured on the server yet',
  },
  missingSecretBody: {
    ar: 'أضف متغير البيئة ADMIN_SECRET في إعدادات Vercel (Environment Variables) أو في ملف .env المحلي ثم أعد المحاولة.',
    en: 'Add ADMIN_SECRET in Vercel Environment Variables or local .env, then try again.',
  },
  dashboardKicker: { ar: 'إدارة المحتوى والتواصل', en: 'Content & Requests Console' },
  dashboardTitle: { ar: 'لوحة التحكم والإدارة', en: 'Admin Dashboard' },
  tabRequests: { ar: 'طلبات التواصل', en: 'Contact Requests' },
  tabChronicle: { ar: 'كروت الرئيسية واللينكات', en: 'Home Cards & Links' },
  refresh: { ar: 'تحديث', en: 'Refresh' },
  exportCsv: { ar: 'تصدير CSV', en: 'Export CSV' },
  signOut: { ar: 'تسجيل الخروج', en: 'Sign Out' },
  allLabel: { ar: 'إجمالي الطلبات', en: 'All Requests' },
  searchPlaceholder: {
    ar: 'ابحث بالاسم، رقم الهاتف، غرض التواصل، أو نص الرسالة...',
    en: 'Search by name, phone, purpose, or message...',
  },
  emptyTitle: { ar: 'لا توجد طلبات مطابقة', en: 'No matching requests' },
  emptySub: {
    ar: 'جرّب تغيير الفلتر أو البحث بكلمة أخرى، أو اضغط تحديث لجلب أحدث الطلبات.',
    en: 'Try changing the status filter or search query, or click Refresh.',
  },
  selectPrompt: {
    ar: 'اختر أي طلب من القائمة لعرض تفاصيله وإدارته',
    en: 'Select a request from the list to inspect and manage it',
  },
  phoneLabel: { ar: 'رقم الهاتف', en: 'Phone Number' },
  whatsapp: { ar: 'واتساب', en: 'WhatsApp' },
  copyPhone: { ar: 'نسخ', en: 'Copy' },
  copied: { ar: 'تم النسخ', en: 'Copied' },
  purposeLabel: { ar: 'غرض التواصل', en: 'Purpose of Contact' },
  messageLabel: { ar: 'نص الرسالة', en: 'Message' },
  statusLabel: { ar: 'تغيير حالة الطلب', en: 'Request Status' },
  notesLabel: { ar: 'ملاحظات الإدارة الداخلية', en: 'Internal Admin Notes' },
  notesPlaceholder: {
    ar: 'اكتب ملاحظات المتابعة هنا (مثل: تم الاتصال وتحديد موعد الندوة)...',
    en: 'Add internal follow-up notes here...',
  },
  saveNotes: { ar: 'حفظ الملاحظات', en: 'Save Notes' },
  savingNotes: { ar: 'جارٍ الحفظ...', en: 'Saving...' },
  notesSaved: { ar: 'تم حفظ الملاحظات', en: 'Notes saved' },
  deleteRequest: { ar: 'حذف الطلب', en: 'Delete Request' },
  confirmDeleteMsg: {
    ar: 'هل أنت متأكد من حذف هذا الطلب نهائياً من قاعدة البيانات؟',
    en: 'Are you sure you want to permanently delete this request?',
  },
  confirmDeleteBtn: { ar: 'تأكيد الحذف', en: 'Confirm Delete' },
  cancelBtn: { ar: 'إلغاء', en: 'Cancel' },
  receivedAt: { ar: 'تاريخ الإرسال', en: 'Received At' },
  updatedAt: { ar: 'آخر تحديث', en: 'Last Updated' },
  sourceLabel: { ar: 'المصدر', en: 'Source' },
  close: { ar: 'إغلاق', en: 'Close' },
};

function formatWhatsAppUrl(rawPhone) {
  let digits = String(rawPhone || '').replace(/\D/g, '');
  if (!digits) return null;
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('01') && digits.length === 11) {
    digits = `20${digits.slice(1)}`;
  }
  return `https://wa.me/${digits}`;
}

function formatDateTime(iso, lang) {
  if (!iso) return '—';
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function escapeCsvCell(value) {
  const str = String(value ?? '').replace(/\r?\n/g, ' ');
  return `"${str.replace(/"/g, '""')}"`;
}

function RequestDetailPanel({
  item,
  lang,
  t,
  onStatusChange,
  onSaveNotes,
  onDelete,
  updatingId,
  deletingId,
  onClose,
}) {
  const [notesDraft, setNotesDraft] = useState(item?.adminNotes || '');
  const [notesSavedToast, setNotesSavedToast] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setNotesDraft(item?.adminNotes || '');
    setNotesSavedToast(false);
    setCopiedPhone(false);
    setConfirmDelete(false);
  }, [item?.id, item?.adminNotes]);

  if (!item) {
    return (
      <div className="rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-10 text-center flex flex-col items-center justify-center gap-3 min-h-[360px]">
        <span className="material-symbols-outlined text-[42px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          inbox
        </span>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {t(COPY.selectPrompt)}
        </p>
      </div>
    );
  }

  const statusInfo = STATUS_META[item.status] || STATUS_META.new;
  const whatsappUrl = formatWhatsAppUrl(item.contactInfo);
  const isUpdating = updatingId === item.id;
  const isDeleting = deletingId === item.id;
  const notesChanged = notesDraft.trim() !== (item.adminNotes || '').trim();

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(item.contactInfo);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleNotesSubmit = async (e) => {
    e.preventDefault();
    const ok = await onSaveNotes(item.id, notesDraft);
    if (ok) {
      setNotesSavedToast(true);
      setTimeout(() => setNotesSavedToast(false), 2200);
    }
  };

  return (
    <div className="rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col">
      {/* Detail Header */}
      <div className="p-5 sm:p-6 border-b border-light-outline dark:border-dark-outline flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {item.fullName}
            </h2>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-label text-label-sm ${statusInfo.badgeClass}`}
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                {statusInfo.icon}
              </span>
              {t(statusInfo)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>
              {t(COPY.receivedAt)}: <span className="tabular-nums">{formatDateTime(item.createdAt, lang)}</span>
            </span>
            {item.updatedAt && item.updatedAt !== item.createdAt && (
              <span>
                {t(COPY.updatedAt)}: <span className="tabular-nums">{formatDateTime(item.updatedAt, lang)}</span>
              </span>
            )}
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t(COPY.close)}
            className="w-9 h-9 rounded border border-light-outline dark:border-dark-outline flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col gap-6">
        {/* Phone + Direct Actions */}
        <div className="p-4 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t(COPY.phoneLabel)}
            </span>
            <span
              dir="ltr"
              className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums text-start"
            >
              {item.contactInfo}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-label text-label-sm hover:bg-emerald-500/20 transition-colors"
              >
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  chat
                </span>
                {t(COPY.whatsapp)}
              </a>
            )}

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                {copiedPhone ? 'check' : 'content_copy'}
              </span>
              {copiedPhone ? t(COPY.copied) : t(COPY.copyPhone)}
            </button>
          </div>
        </div>

        {/* Purpose & Message */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
              {t(COPY.purposeLabel)}
            </span>
            <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              {item.purpose}
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
              {t(COPY.messageLabel)}
            </span>
            <div className="p-4 rounded bg-light-surface-variant/40 dark:bg-dark-background/70 border border-light-outline dark:border-dark-outline font-body text-body-md text-light-on-surface dark:text-dark-on-surface whitespace-pre-wrap leading-relaxed">
              {item.message}
            </div>
          </div>
        </div>

        {/* Status Update Controls */}
        <div className="flex flex-col gap-2.5">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t(COPY.statusLabel)}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {Object.entries(STATUS_META).map(([key, meta]) => {
              const active = item.status === key;
              return (
                <button
                  key={key}
                  type="button"
                  disabled={isUpdating || active}
                  onClick={() => onStatusChange(item.id, key)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded border font-label text-label-sm transition-all duration-state-change ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary shadow-sm'
                      : 'bg-light-background dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface border-light-outline dark:border-dark-outline hover:border-light-primary dark:hover:border-dark-primary disabled:opacity-60'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {meta.icon}
                  </span>
                  <span>{t(meta)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Internal Admin Notes */}
        <form onSubmit={handleNotesSubmit} className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={`notes-${item.id}`}
              className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              {t(COPY.notesLabel)}
            </label>
            {notesSavedToast && (
              <span className="inline-flex items-center gap-1 font-label text-label-sm text-emerald-600 dark:text-emerald-400">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                {t(COPY.notesSaved)}
              </span>
            )}
          </div>
          <textarea
            id={`notes-${item.id}`}
            rows={3}
            maxLength={2000}
            value={notesDraft}
            onChange={(e) => setNotesDraft(e.target.value)}
            placeholder={t(COPY.notesPlaceholder)}
            className="w-full px-3.5 py-2.5 rounded bg-light-surface-variant/60 dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none"
          />
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t(COPY.sourceLabel)}: <span dir="ltr">{item.source}</span>
            </span>
            <MotionButton
              type="submit"
              disabled={isUpdating || !notesChanged}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                save
              </span>
              {isUpdating ? t(COPY.savingNotes) : t(COPY.saveNotes)}
            </MotionButton>
          </div>
        </form>

        {/* Delete Request */}
        <div className="pt-4 border-t border-light-outline dark:border-dark-outline">
          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-1.5 font-label text-label-sm text-crimson dark:text-[#FF8A80] hover:underline"
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                delete
              </span>
              {t(COPY.deleteRequest)}
            </button>
          ) : (
            <div className="p-3.5 rounded bg-crimson/10 border border-crimson/35 flex flex-wrap items-center justify-between gap-3">
              <span className="font-body text-body-sm text-crimson dark:text-[#FFEDEB]">
                {t(COPY.confirmDeleteMsg)}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => onDelete(item.id)}
                  className="px-3.5 py-1.5 rounded bg-crimson text-on-crimson font-label text-label-sm hover:opacity-90 disabled:opacity-60"
                >
                  {t(COPY.confirmDeleteBtn)}
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setConfirmDelete(false)}
                  className="px-3.5 py-1.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-label text-label-sm"
                >
                  {t(COPY.cancelBtn)}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { lang, t } = useApp();

  const [adminKey, setAdminKey] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [missingSecretError, setMissingSecretError] = useState(false);
  const [actionError, setActionError] = useState('');

  const [items, setItems] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, in_review: 0, replied: 0, archived: 0 });
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [activeTab, setActiveTab] = useState('requests');
  const [chronicleCount, setChronicleCount] = useState(null);

  useEffect(() => {
    document.title = t(COPY.pageTitle);
  }, [t]);

  const fetchRequests = useCallback(
    async (keyToUse, { silent = false } = {}) => {
      if (!keyToUse) return false;
      if (!silent) setLoading(true);
      setAuthError('');
      setMissingSecretError(false);
      setActionError('');

      try {
        const res = await fetch('/api/contact', {
          headers: { 'x-admin-key': keyToUse },
        });
        const data = await res.json().catch(() => ({}));

        if (res.status === 503 && data?.code === 'ADMIN_SECRET_NOT_CONFIGURED') {
          setMissingSecretError(true);
          setIsAuthenticated(false);
          return false;
        }

        if (res.status === 401) {
          setAuthError(t(COPY.wrongPassword));
          setIsAuthenticated(false);
          setAdminKey('');
          try {
            sessionStorage.removeItem(STORAGE_KEY);
          } catch {
            // ignore
          }
          return false;
        }

        if (!res.ok) {
          throw new Error(data?.error || 'Request failed');
        }

        const fetchedItems = Array.isArray(data.items) ? data.items : [];
        setItems(fetchedItems);
        setStats(
          data.stats || {
            total: fetchedItems.length,
            new: fetchedItems.filter((i) => i.status === 'new').length,
            in_review: fetchedItems.filter((i) => i.status === 'in_review').length,
            replied: fetchedItems.filter((i) => i.status === 'replied').length,
            archived: fetchedItems.filter((i) => i.status === 'archived').length,
          }
        );
        setIsAuthenticated(true);
        try {
          sessionStorage.setItem(STORAGE_KEY, keyToUse);
        } catch {
          // ignore
        }
        setSelectedId((prev) =>
          prev && fetchedItems.some((item) => item.id === prev)
            ? prev
            : fetchedItems[0]?.id || null
        );
        return true;
      } catch (err) {
        setActionError(err.message || 'Network error');
        return false;
      } finally {
        setLoading(false);
      }
    },
    [t]
  );

  useEffect(() => {
    if (adminKey && !isAuthenticated) {
      fetchRequests(adminKey);
    }
  }, [adminKey, isAuthenticated, fetchRequests]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const trimmed = passwordInput.trim();
    if (!trimmed) return;
    setAdminKey(trimmed);
    const ok = await fetchRequests(trimmed);
    if (ok) setPasswordInput('');
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setAdminKey('');
    setItems([]);
    setSelectedId(null);
    setMobileDetailOpen(false);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.contactInfo.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q) ||
        (item.adminNotes || '').toLowerCase().includes(q)
      );
    });
  }, [items, statusFilter, searchQuery]);

  const selectedItem = useMemo(
    () => filteredItems.find((i) => i.id === selectedId) || items.find((i) => i.id === selectedId) || null,
    [filteredItems, items, selectedId]
  );

  const handleStatusChange = async (id, nextStatus) => {
    setUpdatingId(id);
    setActionError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to update status');

      setItems((prev) => prev.map((it) => (it.id === id ? data.item : it)));
      if (data.stats) setStats(data.stats);
    } catch (err) {
      setActionError(err.message || 'Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSaveNotes = async (id, adminNotes) => {
    setUpdatingId(id);
    setActionError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey,
        },
        body: JSON.stringify({ id, adminNotes }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to save notes');

      setItems((prev) => prev.map((it) => (it.id === id ? data.item : it)));
      if (data.stats) setStats(data.stats);
      return true;
    } catch (err) {
      setActionError(err.message || 'Failed to save notes');
      return false;
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setActionError('');
    try {
      const res = await fetch(`/api/contact?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to delete request');

      const remaining = items.filter((it) => it.id !== id);
      setItems(remaining);
      if (data.stats) setStats(data.stats);
      if (selectedId === id) {
        setSelectedId(remaining[0]?.id || null);
        setMobileDetailOpen(false);
      }
    } catch (err) {
      setActionError(err.message || 'Failed to delete request');
    } finally {
      setDeletingId(null);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'المعرف',
      'الاسم الكامل',
      'رقم الهاتف',
      'غرض التواصل',
      'الحالة',
      'نص الرسالة',
      'ملاحظات الإدارة',
      'المصدر',
      'تاريخ الإرسال',
    ];
    const rows = filteredItems.map((it) =>
      [
        it.id,
        it.fullName,
        it.contactInfo,
        it.purpose,
        t(STATUS_META[it.status] || STATUS_META.new),
        it.message,
        it.adminNotes,
        it.source,
        it.createdAt,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `walid-requests-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filterTabs = [
    { key: 'all', label: t(COPY.allLabel), count: stats.total },
    { key: 'new', label: t(STATUS_META.new), count: stats.new },
    { key: 'in_review', label: t(STATUS_META.in_review), count: stats.in_review },
    { key: 'replied', label: t(STATUS_META.replied), count: stats.replied },
    { key: 'archived', label: t(STATUS_META.archived), count: stats.archived },
  ];

  if (!isAuthenticated) {
    return (
      <PageTransition>
        <section className="flex-1 flex items-center justify-center py-16 px-4 sm:px-6 bg-light-background dark:bg-dark-background">
          <Reveal className="w-full max-w-md">
            <div className="rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-6 sm:p-8 shadow-sm flex flex-col gap-6">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant border border-light-primary/40 dark:border-dark-primary/40 flex items-center justify-center text-light-primary-ink dark:text-dark-primary-ink">
                  <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                    admin_panel_settings
                  </span>
                </div>
                <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                  {t(COPY.loginKicker)}
                </span>
                <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  {t(COPY.loginTitle)}
                </h1>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {t(COPY.loginSub)}
                </p>
              </div>

              {missingSecretError && (
                <div className="p-4 rounded bg-amber-500/10 border border-amber-500/40 flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-amber-800 dark:text-amber-300">
                    {t(COPY.missingSecretTitle)}
                  </span>
                  <p className="font-body text-body-sm text-amber-900/90 dark:text-amber-200/90">
                    {t(COPY.missingSecretBody)}
                  </p>
                </div>
              )}

              {authError && (
                <div className="p-3.5 rounded bg-crimson/10 border border-crimson/35 font-body text-body-sm text-crimson dark:text-[#FFEDEB]">
                  {authError}
                </div>
              )}

              {actionError && !missingSecretError && !authError && (
                <div className="p-3.5 rounded bg-crimson/10 border border-crimson/35 font-body text-body-sm text-crimson dark:text-[#FFEDEB]">
                  {actionError}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    {t(COPY.passwordLabel)}
                  </span>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      dir="ltr"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder={t(COPY.passwordPlaceholder)}
                      className="w-full ps-4 pe-11 py-3 rounded bg-light-surface-variant dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 end-2 flex items-center px-2 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </label>

                <MotionButton
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 disabled:opacity-60 transition-opacity"
                >
                  <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                    lock_open
                  </span>
                  <span>{loading ? t(COPY.loggingIn) : t(COPY.loginButton)}</span>
                </MotionButton>
              </form>
            </div>
          </Reveal>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="py-10 sm:py-12 border-b border-light-outline dark:border-dark-outline bg-light-surface-variant/40 dark:bg-dark-surface/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          {/* Top Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                {t(COPY.dashboardKicker)}
              </span>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                {t(COPY.dashboardTitle)}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {activeTab === 'requests' && (
                <>
                  <MotionButton
                    type="button"
                    onClick={() => fetchRequests(adminKey)}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-label text-label-sm hover:border-light-primary dark:hover:border-dark-primary transition-colors"
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] ${loading ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    >
                      refresh
                    </span>
                    <span>{t(COPY.refresh)}</span>
                  </MotionButton>

                  <MotionButton
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filteredItems.length === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink bg-light-surface dark:bg-dark-surface font-label text-label-sm hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant disabled:opacity-50 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      download
                    </span>
                    <span>{t(COPY.exportCsv)}</span>
                  </MotionButton>
                </>
              )}

              <MotionButton
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-crimson/40 text-crimson dark:text-[#FF8A80] bg-light-surface dark:bg-dark-surface font-label text-label-sm hover:bg-crimson/10 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  logout
                </span>
                <span>{t(COPY.signOut)}</span>
              </MotionButton>
            </div>
          </div>

          {/* Primary Dashboard Section Switcher */}
          <div className="inline-flex self-start flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline">
            {[
              { key: 'requests', icon: 'mail', label: t(COPY.tabRequests), count: stats.total },
              { key: 'chronicle', icon: 'photo_library', label: t(COPY.tabChronicle), count: chronicleCount },
            ].map((tab) => {
              const selected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-md font-label text-label-sm sm:text-label-lg transition-colors ${
                    selected
                      ? 'text-light-on-primary dark:text-dark-on-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="admin-main-tab"
                      transition={BUTTON_SPRING}
                      className="absolute inset-0 rounded-md bg-light-primary dark:bg-dark-primary"
                    />
                  )}
                  <span className="material-symbols-outlined text-[18px] relative z-10" aria-hidden="true">
                    {tab.icon}
                  </span>
                  <span className="relative z-10">
                    {tab.label}
                    {tab.count !== null && tab.count !== undefined ? ` (${tab.count})` : ''}
                  </span>
                </button>
              );
            })}
          </div>

          {/* KPI Stat Cards */}
          {activeTab === 'requests' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {filterTabs.map((tab) => {
                const selected = statusFilter === tab.key;
                const meta = tab.key === 'all' ? null : STATUS_META[tab.key];
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setStatusFilter(tab.key)}
                    className={`text-start p-4 rounded-lg border transition-all duration-state-change flex flex-col gap-1.5 ${
                      selected
                        ? 'bg-light-surface dark:bg-dark-surface border-light-primary dark:border-dark-primary ring-1 ring-light-primary dark:ring-dark-primary shadow-sm'
                        : 'bg-light-surface/80 dark:bg-dark-surface/80 border-light-outline dark:border-dark-outline hover:border-light-primary/60 dark:hover:border-dark-primary/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {tab.label}
                      </span>
                      <span
                        className="material-symbols-outlined text-[18px] text-light-primary-ink dark:text-dark-primary-ink"
                        aria-hidden="true"
                      >
                        {meta ? meta.icon : 'inbox'}
                      </span>
                    </div>
                    <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-8 sm:py-10 flex-1 bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          {activeTab === 'chronicle' ? (
            <AdminChronicleManager adminKey={adminKey} onCountChange={setChronicleCount} />
          ) : (
            <>
          {actionError && (
            <div className="p-4 rounded bg-crimson/10 border border-crimson/35 font-body text-body-sm text-crimson dark:text-[#FFEDEB]">
              {actionError}
            </div>
          )}

          {/* Search & Status Filter Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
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
                className="w-full ps-10 pe-4 py-2.5 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-sm focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none"
              />
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline self-start lg:self-auto">
              {filterTabs.map((tab) => {
                const active = statusFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setStatusFilter(tab.key)}
                    className={`relative px-3 py-1.5 rounded font-label text-label-sm transition-colors ${
                      active
                        ? 'text-light-on-primary dark:text-dark-on-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="admin-status-filter"
                        transition={BUTTON_SPRING}
                        className="absolute inset-0 rounded bg-light-primary dark:bg-dark-primary"
                      />
                    )}
                    <span className="relative z-10">
                      {tab.label} ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Master-Detail Content */}
          {filteredItems.length === 0 ? (
            <div className="rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-12 text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-[42px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                search_off
              </span>
              <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                {t(COPY.emptyTitle)}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
                {t(COPY.emptySub)}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Requests List */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                {filteredItems.map((item) => {
                  const isSelected = selectedItem?.id === item.id;
                  const statusInfo = STATUS_META[item.status] || STATUS_META.new;

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      layout
                      onClick={() => {
                        setSelectedId(item.id);
                        setMobileDetailOpen(true);
                      }}
                      className={`w-full text-start p-4 rounded-lg border transition-colors duration-state-change flex flex-col gap-2 ${
                        isSelected
                          ? 'bg-light-surface dark:bg-dark-surface border-light-primary dark:border-dark-primary ring-1 ring-light-primary/40 dark:ring-dark-primary/40'
                          : 'bg-light-surface dark:bg-dark-surface border-light-outline dark:border-dark-outline hover:border-light-primary/60 dark:hover:border-dark-primary/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface line-clamp-1">
                          {item.fullName}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-label text-[11px] shrink-0 ${statusInfo.badgeClass}`}
                        >
                          {t(statusInfo)}
                        </span>
                      </div>

                      <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink line-clamp-1">
                        {item.purpose}
                      </span>

                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                        {item.message}
                      </p>

                      <div className="pt-1 flex items-center justify-between gap-2 font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        <span dir="ltr" className="tabular-nums">
                          {item.contactInfo}
                        </span>
                        <div className="flex items-center gap-2">
                          {item.adminNotes && (
                            <span
                              className="material-symbols-outlined text-[15px] text-light-primary-ink dark:text-dark-primary-ink"
                              title={t(COPY.notesLabel)}
                            >
                              sticky_note_2
                            </span>
                          )}
                          <span className="tabular-nums">{formatDateTime(item.createdAt, lang)}</span>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Desktop Sticky Detail Panel */}
              <div className="hidden lg:block lg:col-span-7 sticky top-24">
                <RequestDetailPanel
                  item={selectedItem}
                  lang={lang}
                  t={t}
                  onStatusChange={handleStatusChange}
                  onSaveNotes={handleSaveNotes}
                  onDelete={handleDelete}
                  updatingId={updatingId}
                  deletingId={deletingId}
                />
              </div>
            </div>
          )}
            </>
          )}
        </div>
      </section>

      {/* Mobile / Tablet Detail Modal */}
      <AnimatePresence>
        {mobileDetailOpen && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileDetailOpen(false)}
            className="lg:hidden fixed inset-0 z-50 bg-[#14100D]/80 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto flex items-start justify-center"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl my-4"
            >
              <RequestDetailPanel
                item={selectedItem}
                lang={lang}
                t={t}
                onStatusChange={handleStatusChange}
                onSaveNotes={handleSaveNotes}
                onDelete={handleDelete}
                updatingId={updatingId}
                deletingId={deletingId}
                onClose={() => setMobileDetailOpen(false)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
