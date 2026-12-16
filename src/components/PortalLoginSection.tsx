import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  GraduationCap,
  KeyRound,
  Lock,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { useSchoolApp } from '../context/ThemeContext';

type PortalRole = 'student' | 'parent' | 'exam';

interface PortalConfigState {
  admissionPortalUrl: string;
  examPortalUrl: string;
  webhookConfigured: boolean;
}

export const PortalLoginSection: React.FC = () => {
  const { navigateTo } = useSchoolApp();
  const [activeRole, setActiveRole] = useState<PortalRole>('parent');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successState, setSuccessState] = useState<{
    message: string;
    redirectUrl: string;
  } | null>(null);

  const [config, setConfig] = useState<PortalConfigState>({
    admissionPortalUrl: 'https://www.campusnurseryschool.org/cns/',
    examPortalUrl: '',
    webhookConfigured: false,
  });

  useEffect(() => {
    let mounted = true;
    fetch('/api/portal/config', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && data) {
          setConfig({
            admissionPortalUrl: data.admissionPortalUrl || 'https://www.campusnurseryschool.org/cns/',
            examPortalUrl: data.examPortalUrl || '',
            webhookConfigured: Boolean(data.webhookConfigured),
          });
        }
      })
      .catch(() => {
        // Keep defaults
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessState(null);

    if (!identifier.trim() || !password) {
      setErrorMsg('Please enter both Login ID / Email / Mobile and Password.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/portal/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: activeRole,
          identifier: identifier.trim(),
          password,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        redirectUrl?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to sign in. Please verify your portal credentials.');
        return;
      }
      setSuccessState({
        message: data.message || 'Credentials verified.',
        redirectUrl: data.redirectUrl || config.admissionPortalUrl,
      });
    } catch {
      setErrorMsg('Network error while connecting to the portal server.');
    } finally {
      setSubmitting(false);
    }
  };

  const roleDetails: Record<
    PortalRole,
    { title: string; subtitle: string; idLabel: string; idPlaceholder: string; icon: typeof Users }
  > = {
    parent: {
      title: 'Parent & Admission Portal (/cns/)',
      subtitle: 'Access Session 2027-28 online admission application, fee status, and parent updates.',
      idLabel: 'Registered Email / 10-Digit Mobile',
      idPlaceholder: 'parent@example.com or 9413011084',
      icon: Users,
    },
    student: {
      title: 'Student Portal Login',
      subtitle: 'Access student profile, class notices, and school activity updates.',
      idLabel: 'Student ID / Registered Mobile',
      idPlaceholder: 'Enter Student ID or Registered Mobile',
      icon: GraduationCap,
    },
    exam: {
      title: 'Exam & Assessment App Login',
      subtitle: 'Connect to the integrated Exam & Regular Assessment portal.',
      idLabel: 'Candidate / Student Roll No. or Email',
      idPlaceholder: 'Enter Roll Number or Email',
      icon: UserCheck,
    },
  };

  const currentMeta = roleDetails[activeRole];
  const RoleIcon = currentMeta.icon;

  return (
    <section className="py-8 sm:py-12 cns-theme-transition bg-[var(--cns-surface-tint)]/45 min-h-[72vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--cns-border)]">
          <div>
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--cns-primary)] hover:underline mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home Summary
            </button>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141915]">
              Admission &amp; Exam Portal Access
            </h1>
            <p className="text-xs sm:text-sm text-[#5e5e5e] mt-0.5">
              Student, Parent, and Exam Portal sign-in with Admin Media Manager access
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('admin-media')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-[var(--cns-border)] bg-[#ffffff] text-[var(--cns-primary)] hover:bg-[var(--cns-primary)] hover:text-white transition-colors self-start"
          >
            <Lock className="w-4 h-4" />
            Admin Media &amp; Birthdays (/admin/media)
          </button>
        </div>

        <div className="rounded-2xl border border-[var(--cns-border)] bg-[#ffffff] shadow-sm overflow-hidden">
          {/* Role Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Portal login roles"
            className="grid grid-cols-1 sm:grid-cols-3 border-b border-[var(--cns-border)] bg-[var(--cns-surface-tint)]"
          >
            {(['parent', 'student', 'exam'] as PortalRole[]).map((role) => {
              const isSelected = activeRole === role;
              const labelMap: Record<PortalRole, string> = {
                parent: 'Parent Login (Admissions)',
                student: 'Student Login',
                exam: 'Exam Portal Login',
              };
              return (
                <button
                  key={role}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveRole(role);
                    setErrorMsg(null);
                    setSuccessState(null);
                  }}
                  className={`px-4 py-3.5 text-sm font-bold transition-colors border-b-2 ${
                    isSelected
                      ? 'bg-[#ffffff] text-[var(--cns-primary)] border-[var(--cns-primary)]'
                      : 'text-[#363d38] border-transparent hover:text-[var(--cns-primary)]'
                  }`}
                >
                  {labelMap[role]}
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-start gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] flex items-center justify-center text-[var(--cns-primary)] shrink-0">
                  <RoleIcon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#141915]">
                    {currentMeta.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5e5e5e] mt-0.5 text-justify">
                    {currentMeta.subtitle}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="portal-login-id"
                    className="block text-xs font-semibold text-[#363d38] mb-1"
                  >
                    {currentMeta.idLabel}
                  </label>
                  <input
                    id="portal-login-id"
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder={currentMeta.idPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="portal-login-password"
                    className="block text-xs font-semibold text-[#363d38] mb-1"
                  >
                    Password
                  </label>
                  <input
                    id="portal-login-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter portal password"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fcfcfc] border border-[var(--cns-border)] rounded-lg focus:outline-2 focus:outline-[var(--cns-primary)]"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs sm:text-sm font-medium text-[var(--cns-accent-deep)] bg-[var(--cns-accent-soft)] border border-[var(--cns-border)] rounded-lg px-3.5 py-2.5"
                  >
                    {errorMsg}
                  </p>
                )}

                {successState && (
                  <div
                    role="status"
                    className="rounded-xl border border-[var(--cns-border)] bg-[var(--cns-surface-tint)] p-4 space-y-2.5"
                  >
                    <p className="text-sm font-semibold text-[var(--cns-primary)]">
                      {successState.message}
                    </p>
                    <a
                      href={successState.redirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors"
                    >
                      Continue to Portal
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[var(--cns-primary)] hover:bg-[var(--cns-primary-dark)] rounded-lg transition-colors disabled:opacity-60"
                  >
                    <KeyRound className="w-4 h-4" />
                    {submitting ? 'Verifying...' : 'Sign In to Portal'}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('admission')}
                    className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--cns-primary)] border border-[var(--cns-border)] rounded-lg hover:bg-[var(--cns-surface-tint)] transition-colors"
                  >
                    New Admission Registration (/cns/)
                  </button>
                </div>
              </form>
            </div>

            {/* Right Information Column */}
            <div className="lg:col-span-5 rounded-xl bg-[var(--cns-surface-tint)] border border-[var(--cns-border)] p-5 space-y-4">
              <div className="flex items-center gap-2 text-[var(--cns-primary)]">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="font-display text-base font-bold text-[#141915]">
                  Direct Portal Links
                </h3>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="rounded-lg bg-[#ffffff] border border-black/10 p-3.5 space-y-1.5">
                  <p className="font-bold text-[#141915]">Admission Application Portal (/cns/)</p>
                  <p className="text-xs text-[#5e5e5e] break-all font-mono-tabular">
                    {config.admissionPortalUrl}
                  </p>
                  <a
                    href={config.admissionPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--cns-uor-blue)] hover:underline pt-1"
                  >
                    Open Admission Portal
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="rounded-lg bg-[#ffffff] border border-black/10 p-3.5 space-y-1.5">
                  <p className="font-bold text-[#141915]">Exam &amp; Assessment App</p>
                  {config.examPortalUrl ? (
                    <>
                      <p className="text-xs text-[#5e5e5e] break-all font-mono-tabular">
                        {config.examPortalUrl}
                      </p>
                      <a
                        href={config.examPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--cns-uor-blue)] hover:underline pt-1"
                      >
                        Open Exam App
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </>
                  ) : (
                    <p className="text-xs text-[#5e5e5e] leading-relaxed">
                      Configure <span className="font-mono-tabular">EXAM_PORTAL_URL</span> and{' '}
                      <span className="font-mono-tabular">PORTAL_AUTH_WEBHOOK_URL</span> in your
                      server <span className="font-mono-tabular">.env</span> file to route Exam App
                      logins directly to your hosted assessment portal.
                    </p>
                  )}
                </div>

                <div className="rounded-lg bg-[#ffffff] border border-black/10 p-3.5 space-y-1">
                  <p className="font-bold text-[#141915]">School Media &amp; Birthday Admin</p>
                  <p className="text-xs text-[#5e5e5e]">
                    Manage periodic folder photos and daily student birthday records.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigateTo('admin-media')}
                    className="text-xs font-bold text-[var(--cns-primary)] hover:underline pt-1"
                  >
                    Open /admin/media →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
