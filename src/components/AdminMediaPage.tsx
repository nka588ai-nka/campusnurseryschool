import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Cake,
  CheckCircle2,
  Eye,
  EyeOff,
  FolderPlus,
  Images,
  LogOut,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  Upload,
} from 'lucide-react';
import { useRefreshMedia } from '../config/mediaConfig';
import { useSchoolApp } from '../context/ThemeContext';
import { SafeImage } from './SafeImage';

interface AdminSectionRow {
  slug: string;
  label: string;
  description: string;
}

interface AdminPhotoRow {
  id: number;
  section_folder: string;
  image_url: string;
  caption: string;
  display_order: number;
  is_active: number;
  created_at: string;
}

interface AdminBirthdayRow {
  id: number;
  full_name: string;
  role_or_class: string;
  date_of_birth: string;
  photo_url: string;
  is_active: number;
  created_at: string;
}

export const AdminMediaPage: React.FC = () => {
  const { navigateTo } = useSchoolApp();
  const refreshGlobalMedia = useRefreshMedia();

  // In-memory Bearer token only (never written to localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string>('');
  const [authState, setAuthState] = useState<{
    loaded: boolean;
    needsSetup: boolean;
    envPasswordConfigured: boolean;
  }>({ loaded: false, needsSetup: false, envPasswordConfigured: false });

  const [loginPassword, setLoginPassword] = useState('');
  const [setupConfirmPassword, setSetupConfirmPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<'media' | 'birthdays'>('media');
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Media manager state
  const [sections, setSections] = useState<AdminSectionRow[]>([]);
  const [photos, setPhotos] = useState<AdminPhotoRow[]>([]);
  const [storageInfo, setStorageInfo] = useState<{
    uploadRoot: string;
    isPersistentExternal: boolean;
  } | null>(null);
  const [selectedFolderFilter, setSelectedFolderFilter] = useState<string>('all');

  const [uploadFolder, setUploadFolder] = useState<string>('front-page');
  const [uploadCaption, setUploadCaption] = useState<string>('');
  const [uploadOrder, setUploadOrder] = useState<string>('1');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const [newFolderSlug, setNewFolderSlug] = useState('');
  const [newFolderLabel, setNewFolderLabel] = useState('');

  // Birthdays manager state
  const [birthdayServerInfo, setBirthdayServerInfo] = useState<{
    dateMmDd: string;
    dateFormatted: string;
  }>({ dateMmDd: '', dateFormatted: '' });
  const [birthdays, setBirthdays] = useState<AdminBirthdayRow[]>([]);
  const [newBday, setNewBday] = useState({
    full_name: '',
    role_or_class: 'Play Group (Phulwari)',
    date_of_birth: '',
    photo_url: '',
  });
  const [csvText, setCsvText] = useState('');

  useEffect(() => {
    let mounted = true;
    fetch('/api/admin/auth-state', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && data) {
          setAuthState({
            loaded: true,
            needsSetup: Boolean(data.needsSetup),
            envPasswordConfigured: Boolean(data.envPasswordConfigured),
          });
        } else if (mounted) {
          setAuthState({ loaded: true, needsSetup: false, envPasswordConfigured: false });
        }
      })
      .catch(() => {
        if (mounted) {
          setAuthState({ loaded: true, needsSetup: false, envPasswordConfigured: false });
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  const loadAdminData = useCallback(async (token: string) => {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };
    const [mediaRes, bdayRes] = await Promise.all([
      fetch('/api/admin/media', { headers, cache: 'no-store' }),
      fetch('/api/admin/birthdays', { headers, cache: 'no-store' }),
    ]);

    if (mediaRes.status === 401 || bdayRes.status === 401) {
      setAdminToken('');
      setAuthError('Session expired. Please sign in again.');
      return;
    }

    if (mediaRes.ok) {
      const mData = (await mediaRes.json()) as {
        sections: AdminSectionRow[];
        photos: AdminPhotoRow[];
        storage: { uploadRoot: string; isPersistentExternal: boolean };
      };
      setSections(mData.sections || []);
      setPhotos(mData.photos || []);
      setStorageInfo(mData.storage || null);
    }

    if (bdayRes.ok) {
      const bData = (await bdayRes.json()) as {
        dateMmDd: string;
        dateFormatted: string;
        records: AdminBirthdayRow[];
      };
      setBirthdayServerInfo({
        dateMmDd: bData.dateMmDd || '',
        dateFormatted: bData.dateFormatted || '',
      });
      setBirthdays(bData.records || []);
    }
  }, []);

  useEffect(() => {
    if (adminToken) {
      void loadAdminData(adminToken);
    }
  }, [adminToken, loadAdminData]);

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (loginPassword.length < 8) {
      setAuthError('Password must be at least 8 characters long.');
      return;
    }
    if (loginPassword !== setupConfirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: loginPassword }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not save initial admin password.');
        return;
      }
      setAuthState((prev) => ({ ...prev, needsSetup: false }));
      setAdminToken(data.token);
      setLoginPassword('');
      setSetupConfirmPassword('');
    } catch {
      setAuthError('Failed to connect to the server.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!loginPassword) {
      setAuthError('Please enter your admin password.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: loginPassword }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid password.');
        return;
      }
      setAdminToken(data.token);
      setLoginPassword('');
    } catch {
      setAuthError('Failed to connect to the server.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleCreateSection = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);
    if (!newFolderSlug.trim()) return;

    const res = await fetch('/api/admin/sections', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        slug: newFolderSlug.trim(),
        label: newFolderLabel.trim() || newFolderSlug.trim(),
      }),
    });
    const data = (await res.json()) as { section?: AdminSectionRow; error?: string };
    if (!res.ok) {
      setStatusBanner(data.error || 'Unable to create folder section.');
      return;
    }
    if (data.section) {
      setUploadFolder(data.section.slug);
    }
    setNewFolderSlug('');
    setNewFolderLabel('');
    setStatusBanner(`Created folder section "${data.section?.slug ?? ''}".`);
    await loadAdminData(adminToken);
    await refreshGlobalMedia();
  };

  const handleUploadPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);
    if (!uploadFile) {
      setStatusBanner('Please select an image file (JPG, PNG, WEBP, or GIF) to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('section_folder', uploadFolder);
    formData.append('caption', uploadCaption.trim());
    formData.append('display_order', uploadOrder || '1');
    formData.append('photo', uploadFile);

    setUploading(true);
    try {
      const res = await fetch('/api/admin/media/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
        body: formData,
      });
      const data = (await res.json()) as { photo?: AdminPhotoRow; error?: string };
      if (!res.ok) {
        setStatusBanner(data.error || 'Upload failed.');
        return;
      }
      setUploadCaption('');
      setUploadFile(null);
      setStatusBanner(`Uploaded photo to "${uploadFolder}" folder.`);
      await loadAdminData(adminToken);
      await refreshGlobalMedia();
    } finally {
      setUploading(false);
    }
  };

  const handleTogglePhotoActive = async (photo: AdminPhotoRow) => {
    const res = await fetch(`/api/admin/media/${photo.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ is_active: photo.is_active ? 0 : 1 }),
    });
    if (res.ok) {
      await loadAdminData(adminToken);
      await refreshGlobalMedia();
    }
  };

  const handleDeletePhoto = async (id: number) => {
    const res = await fetch(`/api/admin/media/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      setStatusBanner('Photo deleted.');
      await loadAdminData(adminToken);
      await refreshGlobalMedia();
    }
  };

  const handleAddBirthday = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);
    const res = await fetch('/api/admin/birthdays', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify(newBday),
    });
    const data = (await res.json()) as { record?: AdminBirthdayRow; error?: string };
    if (!res.ok) {
      setStatusBanner(data.error || 'Could not add birthday record.');
      return;
    }
    setNewBday({
      full_name: '',
      role_or_class: 'Play Group (Phulwari)',
      date_of_birth: '',
      photo_url: '',
    });
    setStatusBanner(`Added birthday record for ${data.record?.full_name}.`);
    await loadAdminData(adminToken);
  };

  const handleCsvImport = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);
    if (!csvText.trim()) {
      setStatusBanner('Please upload a .csv file or paste CSV rows first.');
      return;
    }
    const res = await fetch('/api/admin/birthdays/csv', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ csv: csvText }),
    });
    const data = (await res.json()) as { inserted?: number; skipped?: number; error?: string };
    if (!res.ok) {
      setStatusBanner(data.error || 'CSV import failed.');
      return;
    }
    setCsvText('');
    setStatusBanner(
      `Imported ${data.inserted ?? 0} birthday record(s)${data.skipped ? ` (${data.skipped} skipped)` : ''}.`
    );
    await loadAdminData(adminToken);
  };

  const handleCsvFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCsvText(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadSampleCsv = () => {
    const sample =
      'full_name,role_or_class,date_of_birth,photo_url\nStudent Name,Play Group (Phulwari),2022-12-16,\nTeacher Name,Nursery Teacher,1990-05-14,\n';
    const blob = new Blob([sample], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'birthdays-sample.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleToggleBirthdayActive = async (row: AdminBirthdayRow) => {
    const res = await fetch(`/api/admin/birthdays/${row.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ is_active: row.is_active ? 0 : 1 }),
    });
    if (res.ok) {
      await loadAdminData(adminToken);
    }
  };

  const handleDeleteBirthday = async (id: number) => {
    const res = await fetch(`/api/admin/birthdays/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    if (res.ok) {
      await loadAdminData(adminToken);
    }
  };

  const filteredPhotos =
    selectedFolderFilter === 'all'
      ? photos
      : photos.filter((p) => p.section_folder === selectedFolderFilter);

  return (
    <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--cns-border)]">
          <div>
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--cns-primary)] hover:underline mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141915]">
              Admin Media &amp; Birthday Manager
            </h1>
            <p className="text-xs font-mono-tabular text-[#5e5e5e] mt-0.5">
              /admin/media · Database-driven folders &amp; automated midnight birthdays
            </p>
          </div>

          {adminToken && (
            <button
              type="button"
              onClick={() => {
                setAdminToken('');
                setStatusBanner(null);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-[var(--cns-border)] bg-[#ffffff] text-[#363d38] hover:text-[var(--cns-accent-deep)] self-start"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          )}
        </div>

        {/* Auth Gate */}
        {!adminToken ? (
          <div className="max-w-md mx-auto rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2.5 text-[var(--cns-primary)] mb-3">
              <Shield className="w-5 h-5" />
              <h2 className="font-display text-xl font-bold text-[#141915]">
                {authState.needsSetup ? 'Initial Admin Password Setup' : 'Admin Sign In'}
              </h2>
            </div>

            {authState.needsSetup ? (
              <form onSubmit={handleSetupSubmit} className="space-y-4">
                <p className="text-xs sm:text-sm text-[#5e5e5e] leading-relaxed">
                  No <span className="font-mono-tabular">ADMIN_PASSWORD</span> is configured in{' '}
                  <span className="font-mono-tabular">.env</span> yet. Set your initial admin
                  password below to lock and protect <span className="font-mono-tabular">/admin/media</span>.
                </p>
                <div>
                  <label className="block text-xs font-semibold text-[#363d38] mb-1">
                    Create Admin Password (min 8 characters)
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#363d38] mb-1">
                    Confirm Admin Password
                  </label>
                  <input
                    type="password"
                    value={setupConfirmPassword}
                    onChange={(e) => setSetupConfirmPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                  />
                </div>
                {authError && (
                  <p role="alert" className="text-xs font-medium text-[var(--cns-accent-deep)]">
                    {authError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors"
                >
                  {authBusy ? 'Saving...' : 'Save Admin Password & Open Manager'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <p className="text-xs sm:text-sm text-[#5e5e5e]">
                  {authState.envPasswordConfigured
                    ? 'Enter your server ADMIN_PASSWORD to manage photo folders and birthdays.'
                    : 'Enter your admin password to manage photo folders and birthdays.'}
                </p>
                <div>
                  <label className="block text-xs font-semibold text-[#363d38] mb-1">
                    Admin Password
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                  />
                </div>
                {authError && (
                  <p role="alert" className="text-xs font-medium text-[var(--cns-accent-deep)]">
                    {authError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={authBusy || !authState.loaded}
                  className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors"
                >
                  {authBusy ? 'Signing In...' : 'Sign In'}
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Manager Tabs + Storage Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Admin sections"
                className="inline-flex items-center gap-1 p-1 bg-[#ffffff] border border-[var(--cns-border)] rounded-lg self-start"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'media'}
                  onClick={() => setActiveTab('media')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors ${
                    activeTab === 'media'
                      ? 'bg-[var(--cns-primary)] text-white'
                      : 'text-[#363d38] hover:text-[var(--cns-primary)]'
                  }`}
                >
                  <Images className="w-4 h-4" />
                  Periodic Photo Folders ({photos.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'birthdays'}
                  onClick={() => setActiveTab('birthdays')}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors ${
                    activeTab === 'birthdays'
                      ? 'bg-[var(--cns-primary)] text-white'
                      : 'text-[#363d38] hover:text-[var(--cns-primary)]'
                  }`}
                >
                  <Cake className="w-4 h-4" />
                  Daily Birthdays ({birthdays.length})
                </button>
              </div>

              {storageInfo && (
                <div className="text-xs font-mono-tabular px-3.5 py-2 rounded-lg bg-[#ffffff] border border-[var(--cns-border)] text-[#363d38]">
                  Upload Storage: <strong>{storageInfo.uploadRoot}</strong>{' '}
                  {storageInfo.isPersistentExternal ? '(Persistent External)' : '(Local Dev)'}
                </div>
              )}
            </div>

            {statusBanner && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-[var(--cns-border)] bg-[#ffffff] px-4 py-3 text-sm font-medium text-[var(--cns-primary)]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusBanner}</span>
              </div>
            )}

            {/* TAB 1: PERIODIC PHOTO FOLDERS */}
            {activeTab === 'media' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Upload Photo Form */}
                  <form
                    onSubmit={handleUploadPhoto}
                    className="lg:col-span-7 rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm space-y-4"
                  >
                    <div className="flex items-center gap-2 text-[var(--cns-primary)]">
                      <Upload className="w-5 h-5" />
                      <h2 className="font-display text-lg font-bold text-[#141915]">
                        Upload Photo to Folder
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#363d38] mb-1">
                          Section Folder
                        </label>
                        <select
                          value={uploadFolder}
                          onChange={(e) => setUploadFolder(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                        >
                          {sections.map((sec) => (
                            <option key={sec.slug} value={sec.slug}>
                              {sec.label} ({sec.slug})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#363d38] mb-1">
                          Display Order
                        </label>
                        <input
                          type="number"
                          value={uploadOrder}
                          onChange={(e) => setUploadOrder(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg font-mono-tabular"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#363d38] mb-1">
                        Caption / Alt Description
                      </label>
                      <input
                        type="text"
                        value={uploadCaption}
                        onChange={(e) => setUploadCaption(e.target.value)}
                        placeholder="e.g., Annual Function 2026 Stage Celebration"
                        className="w-full px-3.5 py-2 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#363d38] mb-1">
                        Photo File (JPG, PNG, WEBP, GIF — max 5 MB)
                      </label>
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.webp,.gif,image/*"
                        onChange={(e) => setUploadFile(e.target.files?.[0] ?? null)}
                        className="w-full text-xs text-[#363d38] file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[var(--cns-surface-tint)] file:text-[var(--cns-primary)]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={uploading}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                      {uploading ? 'Uploading...' : 'Upload Photo'}
                    </button>
                  </form>

                  {/* Create New Folder Category */}
                  <form
                    onSubmit={handleCreateSection}
                    className="lg:col-span-5 rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm space-y-4"
                  >
                    <div className="flex items-center gap-2 text-[var(--cns-primary)]">
                      <FolderPlus className="w-5 h-5" />
                      <h2 className="font-display text-lg font-bold text-[#141915]">
                        Add New Folder Section
                      </h2>
                    </div>
                    <p className="text-xs text-[#5e5e5e] leading-relaxed">
                      Add new periodic photo folders (for example{' '}
                      <span className="font-mono-tabular">sports-day</span> or{' '}
                      <span className="font-mono-tabular">annual-exhibition</span>) without editing
                      any code.
                    </p>
                    <div>
                      <label className="block text-xs font-semibold text-[#363d38] mb-1">
                        Folder Slug (lowercase letters, numbers, hyphens)
                      </label>
                      <input
                        type="text"
                        value={newFolderSlug}
                        onChange={(e) => setNewFolderSlug(e.target.value)}
                        placeholder="e.g., annual-function-2026"
                        className="w-full px-3.5 py-2 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg font-mono-tabular"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#363d38] mb-1">
                        Section Title
                      </label>
                      <input
                        type="text"
                        value={newFolderLabel}
                        onChange={(e) => setNewFolderLabel(e.target.value)}
                        placeholder="e.g., Annual Function 2026"
                        className="w-full px-3.5 py-2 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--cns-primary)] border border-[var(--cns-border)] rounded-lg hover:bg-[var(--cns-surface-tint)]"
                    >
                      <Plus className="w-4 h-4" />
                      Create Folder
                    </button>
                  </form>
                </div>

                {/* Folder Filter Bar + Photo Grid */}
                <div className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedFolderFilter('all')}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                          selectedFolderFilter === 'all'
                            ? 'bg-[var(--cns-primary)] text-white border-[var(--cns-primary)]'
                            : 'bg-[#fcfcfc] text-[#363d38] border-[var(--cns-border)]'
                        }`}
                      >
                        All Folders ({photos.length})
                      </button>
                      {sections.map((sec) => {
                        const count = photos.filter((p) => p.section_folder === sec.slug).length;
                        return (
                          <button
                            key={sec.slug}
                            type="button"
                            onClick={() => setSelectedFolderFilter(sec.slug)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                              selectedFolderFilter === sec.slug
                                ? 'bg-[var(--cns-primary)] text-white border-[var(--cns-primary)]'
                                : 'bg-[#fcfcfc] text-[#363d38] border-[var(--cns-border)]'
                            }`}
                          >
                            {sec.slug} ({count})
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => void loadAdminData(adminToken)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--cns-primary)] hover:underline"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Refresh
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredPhotos.map((photo) => (
                      <article
                        key={photo.id}
                        className={`rounded-xl border overflow-hidden flex flex-col justify-between ${
                          photo.is_active
                            ? 'border-[var(--cns-border)] bg-[#ffffff]'
                            : 'border-dashed border-black/25 bg-black/5 opacity-75'
                        }`}
                      >
                        <div>
                          <div className="aspect-[4/3] bg-[#f4f7f5] overflow-hidden">
                            <SafeImage
                              src={photo.image_url}
                              alt={photo.caption || photo.section_folder}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-3 space-y-1">
                            <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular">
                              <span className="px-2 py-0.5 rounded bg-[var(--cns-surface-tint)] text-[var(--cns-primary)] font-semibold">
                                {photo.section_folder}
                              </span>
                              <span className="text-[#5e5e5e]">#{photo.display_order}</span>
                            </div>
                            <p className="text-xs font-medium text-[#141915] line-clamp-2">
                              {photo.caption || photo.image_url}
                            </p>
                          </div>
                        </div>

                        <div className="px-3 py-2.5 border-t border-black/10 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => void handleTogglePhotoActive(photo)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--cns-primary)] hover:underline"
                          >
                            {photo.is_active ? (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                Active
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                Hidden
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => void handleDeletePhoto(photo.id)}
                            aria-label={`Delete photo ${photo.id}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--cns-accent-deep)] hover:underline"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: DAILY BIRTHDAY WISHES */}
            {activeTab === 'birthdays' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Single Add Birthday Form */}
                  <form
                    onSubmit={handleAddBirthday}
                    className="lg:col-span-6 rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm space-y-4"
                  >
                    <h2 className="font-display text-lg font-bold text-[#141915]">
                      Add Student / Staff Birthday
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#363d38] mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={newBday.full_name}
                          onChange={(e) => setNewBday({ ...newBday, full_name: e.target.value })}
                          placeholder="Full name"
                          className="w-full px-3 py-2 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#363d38] mb-1">
                          Class or Role
                        </label>
                        <input
                          type="text"
                          value={newBday.role_or_class}
                          onChange={(e) =>
                            setNewBday({ ...newBday, role_or_class: e.target.value })
                          }
                          placeholder="e.g., Nursery / Teacher"
                          className="w-full px-3 py-2 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#363d38] mb-1">
                          Date of Birth (YYYY-MM-DD)
                        </label>
                        <input
                          type="date"
                          value={newBday.date_of_birth}
                          onChange={(e) =>
                            setNewBday({ ...newBday, date_of_birth: e.target.value })
                          }
                          className="w-full px-3 py-2 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg font-mono-tabular"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#363d38] mb-1">
                          Photo URL (Optional)
                        </label>
                        <input
                          type="text"
                          value={newBday.photo_url}
                          onChange={(e) => setNewBday({ ...newBday, photo_url: e.target.value })}
                          placeholder="/uploads/..."
                          className="w-full px-3 py-2 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg"
                    >
                      <Plus className="w-4 h-4" />
                      Save Birthday Record
                    </button>
                  </form>

                  {/* CSV Bulk Upload */}
                  <form
                    onSubmit={handleCsvImport}
                    className="lg:col-span-6 rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] p-6 shadow-sm space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-lg font-bold text-[#141915]">
                        Bulk CSV Import (students_birthdays)
                      </h2>
                      <button
                        type="button"
                        onClick={handleDownloadSampleCsv}
                        className="text-xs font-semibold text-[var(--cns-uor-blue)] hover:underline"
                      >
                        Download Sample CSV
                      </button>
                    </div>
                    <p className="text-xs text-[#5e5e5e]">
                      Columns: <span className="font-mono-tabular">full_name,role_or_class,date_of_birth,photo_url</span>
                    </p>
                    <input
                      type="file"
                      accept=".csv,text/csv"
                      onChange={handleCsvFileSelect}
                      className="w-full text-xs text-[#363d38] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[var(--cns-surface-tint)] file:text-[var(--cns-primary)]"
                    />
                    <textarea
                      rows={4}
                      value={csvText}
                      onChange={(e) => setCsvText(e.target.value)}
                      placeholder="Paste CSV rows here or choose a .csv file above..."
                      className="w-full px-3 py-2 text-xs font-mono-tabular bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg"
                    >
                      <Upload className="w-4 h-4" />
                      Import CSV Records
                    </button>
                  </form>
                </div>

                {/* Birthdays Table */}
                <div className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] overflow-hidden shadow-sm">
                  <div className="px-6 py-4 bg-[var(--cns-surface-tint)] border-b border-[var(--cns-border)] flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-bold text-[#141915]">
                      Registered Birthdays ({birthdays.length})
                    </h3>
                    <span className="text-xs font-mono-tabular text-[var(--cns-primary)] font-semibold">
                      Server Today: {birthdayServerInfo.dateFormatted} ({birthdayServerInfo.dateMmDd})
                    </span>
                  </div>

                  {birthdays.length === 0 ? (
                    <div className="p-8 text-center text-sm text-[#5e5e5e]">
                      No student or staff birthday records added yet. Use the form or CSV uploader
                      above—matching records automatically display on the Front Page every midnight.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-black/10 text-xs font-semibold text-[#5e5e5e]">
                            <th className="py-3 px-5">Name</th>
                            <th className="py-3 px-5">Class / Role</th>
                            <th className="py-3 px-5">DOB</th>
                            <th className="py-3 px-5">Status</th>
                            <th className="py-3 px-5 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/10">
                          {birthdays.map((row) => {
                            const matchesToday =
                              row.date_of_birth === birthdayServerInfo.dateMmDd ||
                              row.date_of_birth.slice(5, 10) === birthdayServerInfo.dateMmDd;
                            return (
                              <tr key={row.id}>
                                <td className="py-3 px-5 font-semibold text-[#141915]">
                                  {row.full_name}
                                  {matchesToday && row.is_active === 1 && (
                                    <span className="ml-2 px-2 py-0.5 text-[11px] rounded bg-[var(--cns-accent-soft)] text-[var(--cns-accent-deep)]">
                                      Today!
                                    </span>
                                  )}
                                </td>
                                <td className="py-3 px-5 text-[#363d38]">{row.role_or_class}</td>
                                <td className="py-3 px-5 font-mono-tabular text-[#363d38]">
                                  {row.date_of_birth}
                                </td>
                                <td className="py-3 px-5">
                                  <button
                                    type="button"
                                    onClick={() => void handleToggleBirthdayActive(row)}
                                    className="text-xs font-semibold text-[var(--cns-primary)] hover:underline"
                                  >
                                    {row.is_active ? 'Active' : 'Inactive'}
                                  </button>
                                </td>
                                <td className="py-3 px-5 text-right">
                                  <button
                                    type="button"
                                    onClick={() => void handleDeleteBirthday(row.id)}
                                    className="text-xs font-semibold text-[var(--cns-accent-deep)] hover:underline"
                                  >
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
