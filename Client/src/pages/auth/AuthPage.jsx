import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import "./AuthPage.css";
import authHero3d from "../../assets/auth-hero-3d.jpg";
import { apiLogin, apiRegister, apiForgotPassword, apiResetPassword } from "../../api/api";

/* ── Inline SVG icons ─────────────────────────────────────────── */
const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const UserIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const BuildingIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01M16 6h.01M12 10h.01M8 10h.01M16 10h.01" />
  </svg>
);

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MapPinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const BriefcaseFieldIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
  </svg>
);

const KeyIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
  </svg>
);

const UsersFieldIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const BriefcaseStatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" opacity="0.95">
    <path d="M9 3a2 2 0 0 0-2 2v1H4a2 2 0 0 0-2 2v3.5h20V8a2 2 0 0 0-2-2h-3V5a2 2 0 0 0-2-2H9zm0 2h6v1H9V5zM2 13v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6h-7.5v1.5a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V13H2z" />
  </svg>
);

const UsersStatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" opacity="0.95">
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
  </svg>
);

const StarStatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const BrandMarkWhite = () => (
  <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="10" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
    <rect x="8" y="14" width="20" height="14" rx="3" fill="#ffffff" />
    <path d="M14 14V11.5C14 10.12 15.12 9 16.5 9H19.5C20.88 9 22 10.12 22 11.5V14" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="16" y="19" width="4" height="3" rx="1" fill="#2563eb" />
  </svg>
);

/* Reusable icon input */
const Field = ({ id, label, icon, type = "text", value, onChange, placeholder, error }) => (
  <div className="auth-field">
    <label htmlFor={id}>{label}</label>
    <div className="auth-input-wrap">
      <span className="auth-input-icon">{icon}</span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? "is-error" : ""}
      />
    </div>
    {error && <span className="auth-err">{error}</span>}
  </div>
);

const PwField = ({ id, label, show, onToggle, value, onChange, placeholder, error }) => (
  <div className="auth-field">
    <label htmlFor={id}>{label}</label>
    <div className="auth-input-wrap">
      <span className="auth-input-icon"><LockIcon /></span>
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? "is-error" : ""}
      />
      <button
        type="button"
        className="auth-eye"
        onClick={onToggle}
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOffIcon /> : <EyeIcon />}
      </button>
    </div>
    {error && <span className="auth-err">{error}</span>}
  </div>
);

const SelectField = ({ id, label, icon, value, onChange, options, placeholder, error }) => (
  <div className="auth-field">
    <label htmlFor={id}>{label}</label>
    <div className="auth-input-wrap">
      <span className="auth-input-icon">{icon}</span>
      <select
        id={id}
        value={value}
        onChange={onChange}
        className={`${error ? "is-error" : ""} ${!value ? "is-placeholder" : ""}`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
    {error && <span className="auth-err">{error}</span>}
  </div>
);

const INDUSTRY_OPTIONS = [
  "Technology",
  "Finance & Banking",
  "Healthcare",
  "E-commerce & Retail",
  "Education",
  "Consulting",
  "Manufacturing",
  "Media & Design",
  "Other",
];

const COMPANY_SIZE_OPTIONS = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "500+ employees",
];

export default function AuthPage({ mode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.returnTo || "/";

  const [isLogin, setIsLogin] = useState(mode !== "signup");
  const [isForgot, setIsForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState("request"); // "request" | "reset"
  const [issuedCode, setIssuedCode] = useState("");
  const [role, setRole] = useState(location.state?.role || "seeker");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const [apiSuccess, setApiSuccess] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    resetCode: "",
    fullName: "",
    companyName: "",
    phone: "",
    location: "",
    industry: "",
    website: "",
    companySize: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setIsLogin(mode !== "signup");
    setIsForgot(false);
    setForgotStep("request");
    setIssuedCode("");
    setErrors({});
    setApiError("");
    setApiSuccess("");
  }, [mode]);

  const set = (field, val) => {
    setForm((f) => ({ ...f, [field]: val }));
    setErrors((e) => ({ ...e, [field]: "" }));
    if (apiError) setApiError("");
    if (apiSuccess) setApiSuccess("");
  };

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";

    if (isForgot) {
      if (forgotStep === "reset") {
        if (!form.resetCode.trim()) e.resetCode = "Verification code is required";
        if (!form.password) e.password = "New password is required";
        else if (form.password.length < 6) e.password = "Minimum 6 characters";
        if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords don't match";
      }
      setErrors(e);
      return Object.keys(e).length === 0;
    }

    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Minimum 6 characters";

    if (!isLogin) {
      if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords don't match";
      if (role === "seeker") {
        if (!form.fullName.trim()) e.fullName = "Full name is required";
        if (!form.phone.trim()) e.phone = "Phone number is required";
        if (!form.location.trim()) e.location = "City / location is required";
      }
      if (role === "company") {
        if (!form.companyName.trim()) e.companyName = "Company name is required";
        if (!form.industry) e.industry = "Select an industry";
        if (!form.location.trim()) e.location = "Location is required";
        if (form.website.trim() && !/^https?:\/\/.+\..+/i.test(form.website.trim())) {
          e.website = "Use https://example.com";
        }
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setApiError("");
    setApiSuccess("");

    try {
      if (isForgot) {
        if (forgotStep === "request") {
          const res = await apiForgotPassword({ email: form.email, role });
          setIssuedCode(res.resetCode || "");
          setForgotStep("reset");
          setForm((f) => ({ ...f, resetCode: "", password: "", confirmPassword: "" }));
          setSubmitting(false);
          return;
        } else {
          await apiResetPassword({
            email: form.email,
            role,
            code: form.resetCode,
            newPassword: form.password,
          });
          setIsForgot(false);
          setIsLogin(true);
          setForgotStep("request");
          setIssuedCode("");
          setForm((f) => ({ ...f, resetCode: "", password: "", confirmPassword: "" }));
          setApiSuccess("Password updated! Sign in with your new password.");
          setSubmitting(false);
          return;
        }
      }

      let response;
      if (isLogin) {
        response = await apiLogin({ email: form.email, password: form.password, role });
      } else {
        const name = role === "seeker" ? form.fullName : form.companyName;
        response = await apiRegister({
          name,
          email: form.email,
          password: form.password,
          role,
          phone: form.phone,
          location: form.location,
          ...(role === "company"
            ? {
                industry: form.industry,
                website: form.website,
                companySize: form.companySize,
              }
            : {}),
        });
      }

      localStorage.setItem(
        "jc_user",
        JSON.stringify({
          id: response.id,
          email: response.email,
          role: response.role,
          name: response.name,
          phone: response.phone || "",
          location: response.location || "",
          industry: response.industry || "",
          website: response.website || "",
          companySize: response.companySize || "",
          token: response.token,
        })
      );

      window.dispatchEvent(new Event("jc_auth_change"));
      setSubmitting(false);

      if (response.role === "company") {
        navigate(returnTo !== "/" ? returnTo : "/company/dashboard", { replace: true });
      } else {
        navigate(returnTo === "/" ? "/applied-jobs" : returnTo, { replace: true });
      }
    } catch (err) {
      setApiError(err.message || "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  const switchMode = (login) => {
    setIsLogin(login);
    setIsForgot(false);
    setForgotStep("request");
    setIssuedCode("");
    setErrors({});
    setApiError("");
    setApiSuccess("");
  };

  const openForgot = () => {
    setIsForgot(true);
    setForgotStep("request");
    setIssuedCode("");
    setErrors({});
    setApiError("");
    setApiSuccess("");
  };

  return (
    <div className="auth-page">
      {/* ── LEFT HERO PANEL ──────────────────────────────────────── */}
      <div className="auth-panel-left">
        <div className="auth-glow auth-glow-1" />
        <div className="auth-glow auth-glow-2" />

        <div className="auth-hero-inner">
          {/* Top Brand */}
          <Link to="/" className="auth-brand-bar">
            <BrandMarkWhite />
            <span className="auth-brand-name">JobConnect</span>
          </Link>

          {/* Headline & Copy */}
          <div className="auth-hero-copy">
            <h2 className="auth-hero-title">
              Find Your <span className="auth-hero-accent">Dream Job</span>
              <br />
              Build a Better Career
            </h2>
            <p className="auth-hero-sub">
              Connect with top employers and explore exciting opportunities worldwide.
            </p>
          </div>

          {/* Glassmorphic Stats Bar */}
          <div className="auth-stats-pill">
            <div className="auth-stat-item">
              <span className="auth-stat-icon"><BriefcaseStatIcon /></span>
              <div>
                <strong>50K+</strong>
                <small>Job Openings</small>
              </div>
            </div>
            <div className="auth-stat-divider" />
            <div className="auth-stat-item">
              <span className="auth-stat-icon"><UsersStatIcon /></span>
              <div>
                <strong>5K+</strong>
                <small>Companies</small>
              </div>
            </div>
            <div className="auth-stat-divider" />
            <div className="auth-stat-item">
              <span className="auth-stat-icon"><StarStatIcon /></span>
              <div>
                <strong>98%</strong>
                <small>Success Rate</small>
              </div>
            </div>
          </div>

          {/* 3D Illustration */}
          <div className="auth-illus-stage">
            <img src={authHero3d} alt="JobConnect Career" className="auth-illus-img" />
          </div>
        </div>
      </div>

      {/* ── RIGHT FORM PANEL ─────────────────────────────────────── */}
      <div className="auth-panel-right">
        {/* Organic S-curve divider bridging left gradient to white panel */}
        <svg
          className="auth-curve-divider"
          viewBox="0 0 120 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M120,0 L48,0 C10,190 95,380 45,590 C15,720 10,820 0,900 L120,900 Z"
            fill="#ffffff"
          />
        </svg>

        <div className="auth-right-blob" aria-hidden="true" />

        <Link to="/" className="auth-back-link" title="Back to JobConnect" aria-label="Back to JobConnect">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </Link>

        <div className="auth-card">
          {/* Header */}
          <div className="auth-header">
            <h1 className="auth-title">
              {isForgot
                ? "Reset Password"
                : isLogin
                  ? "Welcome Back"
                  : "Create Account"}
            </h1>
            <p className="auth-subtitle">
              {isForgot
                ? forgotStep === "request"
                  ? "Enter your email to get a 6-digit reset code"
                  : "Enter the verification code and choose a new password"
                : isLogin
                  ? "Sign in to continue to JobConnect"
                  : "Join JobConnect today"}
            </p>
          </div>

          {/* Segmented Role Toggle */}
          <div className="auth-role-segmented" role="tablist" aria-label="Account type">
            <button
              type="button"
              role="tab"
              aria-selected={role === "seeker"}
              className={`auth-role-seg-btn ${role === "seeker" ? "active" : ""}`}
              onClick={() => {
                setRole("seeker");
                setErrors({});
              }}
            >
              <UserIcon />
              <span>Job Seeker</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "company"}
              className={`auth-role-seg-btn ${role === "company" ? "active" : ""}`}
              onClick={() => {
                setRole("company");
                setErrors({});
              }}
            >
              <BuildingIcon />
              <span>Company</span>
            </button>
          </div>

          {/* Return notice */}
          {returnTo !== "/" && (
            <div className="auth-notice">Sign in to complete your job application</div>
          )}

          {/* API error / success */}
          {apiError && (
            <div className="auth-api-error" role="alert">
              {apiError}
            </div>
          )}
          {apiSuccess && (
            <div className="auth-api-success" role="status">
              {apiSuccess}
            </div>
          )}
          {isForgot && forgotStep === "reset" && issuedCode && (
            <div className="auth-notice">
              Your verification code: <strong>{issuedCode}</strong> (valid for 15 minutes)
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="auth-form">
            {isForgot ? (
              <>
                <Field
                  id="email"
                  label={role === "company" ? "Work Email" : "Email Address"}
                  icon={<MailIcon />}
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder={role === "company" ? "hr@company.com" : "you@example.com"}
                  error={errors.email}
                />

                {forgotStep === "reset" && (
                  <>
                    <Field
                      id="resetCode"
                      label="Verification Code"
                      icon={<KeyIcon />}
                      value={form.resetCode}
                      onChange={(e) => set("resetCode", e.target.value)}
                      placeholder="Enter 6-digit code"
                      error={errors.resetCode}
                    />
                    <div className="auth-row-2">
                      <PwField
                        id="password"
                        label="New Password"
                        show={showPassword}
                        onToggle={() => setShowPassword((p) => !p)}
                        value={form.password}
                        onChange={(e) => set("password", e.target.value)}
                        placeholder="Min. 6 chars"
                        error={errors.password}
                      />
                      <PwField
                        id="confirmPassword"
                        label="Confirm Password"
                        show={showConfirm}
                        onToggle={() => setShowConfirm((p) => !p)}
                        value={form.confirmPassword}
                        onChange={(e) => set("confirmPassword", e.target.value)}
                        placeholder="Re-enter"
                        error={errors.confirmPassword}
                      />
                    </div>
                  </>
                )}

                <button type="submit" className="auth-submit" disabled={submitting}>
                  {submitting ? (
                    <span className="auth-spinner" />
                  ) : forgotStep === "request" ? (
                    <>
                      <span>Send Reset Code</span>
                      <span aria-hidden="true">→</span>
                    </>
                  ) : (
                    <>
                      <span>Reset Password</span>
                      <span aria-hidden="true">→</span>
                    </>
                  )}
                </button>

                <p className="auth-switch">
                  Remembered your password?{" "}
                  <button type="button" onClick={() => switchMode(true)}>
                    Back to Sign In
                  </button>
                </p>
              </>
            ) : (
              <>
            {/* Name field — signup only */}
            {!isLogin && role === "seeker" && (
              <Field
                id="fullName"
                label="Full Name"
                icon={<UserIcon />}
                value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                placeholder="Enter your full name"
                error={errors.fullName}
              />
            )}
            {!isLogin && role === "company" && (
              <Field
                id="companyName"
                label="Company Name"
                icon={<BuildingIcon />}
                value={form.companyName}
                onChange={(e) => set("companyName", e.target.value)}
                placeholder="Enter your company name"
                error={errors.companyName}
              />
            )}

            {/* Email */}
            <Field
              id="email"
              label={!isLogin && role === "company" ? "Work Email" : "Email Address"}
              icon={<MailIcon />}
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder={!isLogin && role === "company" ? "hr@company.com" : "you@example.com"}
              error={errors.email}
            />

            {/* Seeker extra fields — signup only */}
            {!isLogin && role === "seeker" && (
              <div className="auth-row-2">
                <Field
                  id="phone"
                  label="Phone Number"
                  icon={<PhoneIcon />}
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+91 98765 43210"
                  error={errors.phone}
                />
                <Field
                  id="location"
                  label="City / Location"
                  icon={<MapPinIcon />}
                  value={form.location}
                  onChange={(e) => set("location", e.target.value)}
                  placeholder="Bengaluru, IN"
                  error={errors.location}
                />
              </div>
            )}

            {/* Company extra fields — signup only */}
            {!isLogin && role === "company" && (
              <>
                <div className="auth-row-2">
                  <SelectField
                    id="industry"
                    label="Industry"
                    icon={<BriefcaseFieldIcon />}
                    value={form.industry}
                    onChange={(e) => set("industry", e.target.value)}
                    options={INDUSTRY_OPTIONS}
                    placeholder="Select industry"
                    error={errors.industry}
                  />
                  <SelectField
                    id="companySize"
                    label="Company Size"
                    icon={<UsersFieldIcon />}
                    value={form.companySize}
                    onChange={(e) => set("companySize", e.target.value)}
                    options={COMPANY_SIZE_OPTIONS}
                    placeholder="Team size"
                    error={errors.companySize}
                  />
                </div>
                <div className="auth-row-2">
                  <Field
                    id="location"
                    label="Headquarters"
                    icon={<MapPinIcon />}
                    value={form.location}
                    onChange={(e) => set("location", e.target.value)}
                    placeholder="Mumbai, IN"
                    error={errors.location}
                  />
                  <Field
                    id="website"
                    label="Website (Optional)"
                    icon={<GlobeIcon />}
                    type="url"
                    value={form.website}
                    onChange={(e) => set("website", e.target.value)}
                    placeholder="https://company.com"
                    error={errors.website}
                  />
                </div>
              </>
            )}

            {/* Password & Confirm Password */}
            {isLogin ? (
              <PwField
                id="password"
                label="Password"
                show={showPassword}
                onToggle={() => setShowPassword((p) => !p)}
                value={form.password}
                onChange={(e) => set("password", e.target.value)}
                placeholder="Enter your password"
                error={errors.password}
              />
            ) : (
              <div className="auth-row-2">
                <PwField
                  id="password"
                  label="Password"
                  show={showPassword}
                  onToggle={() => setShowPassword((p) => !p)}
                  value={form.password}
                  onChange={(e) => set("password", e.target.value)}
                  placeholder="Min. 6 chars"
                  error={errors.password}
                />
                <PwField
                  id="confirmPassword"
                  label="Confirm Password"
                  show={showConfirm}
                  onToggle={() => setShowConfirm((p) => !p)}
                  value={form.confirmPassword}
                  onChange={(e) => set("confirmPassword", e.target.value)}
                  placeholder="Re-enter"
                  error={errors.confirmPassword}
                />
              </div>
            )}

            {/* Forgot password */}
            {isLogin && (
              <div className="auth-forgot">
                <button type="button" onClick={openForgot}>
                  Forgot password?
                </button>
              </div>
            )}

            <button type="submit" className="auth-submit" disabled={submitting}>
              {submitting ? (
                <span className="auth-spinner" />
              ) : isLogin ? (
                <>
                  <span>Sign In</span>
                  <span aria-hidden="true">→</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>
              </>
            )}
          </form>

          {!isForgot && (
            <>
              {/* Divider */}
              <div className="auth-divider">
                <span>or continue with</span>
              </div>

              {/* Social */}
              <div className="auth-social-row">
                <button className="auth-social-btn" type="button">
                  <svg width="17" height="17" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  <span>Google</span>
                </button>
                <button className="auth-social-btn" type="button">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="#0A66C2">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </button>
              </div>

              {/* Switch */}
              <p className="auth-switch">
                {isLogin ? (
                  <>
                    Don&apos;t have an account?{" "}
                    <button type="button" onClick={() => switchMode(false)}>
                      Sign up
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button type="button" onClick={() => switchMode(true)}>
                      Log in
                    </button>
                  </>
                )}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
