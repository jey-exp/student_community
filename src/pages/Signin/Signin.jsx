import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import IllustrationLogin from "../../components/ui/IllustrationLogin";
import { Google_SSO, Login_3d } from "../../assets";

const PUBLIC_DOMAINS = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "rediffmail.com"];

function isCollegeEmail(email) {
  if (!email.includes("@")) return false;
  const domain = email.split("@")[1]?.toLowerCase() ?? "";
  if (PUBLIC_DOMAINS.includes(domain)) return false;
  return /\.(edu|ac|edu\.in|ac\.in)(\.in)?$/.test(domain);
}

function AuthInput({ id, label, type = "text", placeholder, value, onChange, error }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label htmlFor={id} className="sr-only">{label}</label>}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={type === "password" ? "new-password" : "email"}
        className={`w-full rounded-2xl border px-5 py-3.5 text-sm bg-white outline-none
          placeholder:text-gray-400 transition-all focus:ring-2
          ${error
            ? "border-red-400 focus:border-red-400 focus:ring-red-200"
            : "border-brand focus:border-brand focus:ring-brand/25"
          }`}
      />
      {error && <p className="text-xs text-red-500 px-1">{error}</p>}
    </div>
  );
}

export default function Signin() {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useApp();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const [errors,   setErrors]   = useState({});
  const [loading,  setLoading]  = useState(false);

  const validate = () => {
    const e = {};
    if (!email.trim())               e.email    = "Email is required.";
    else if (!isCollegeEmail(email)) e.email    = "Please use your college email (e.g. name@cit.edu.in).";
    if (!password)                   e.password = "Password is required.";
    else if (password.length < 6)    e.password = "Password must be at least 6 characters.";
    if (!confirm)                    e.confirm  = "Please confirm your password.";
    else if (confirm !== password)   e.confirm  = "Passwords do not match.";
    return e;
  };

  const handleSignin = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      navigate("/selectcommunity");
    }, 600);
  };

  const handleGoogleSSO = () => {
    setLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      navigate("/selectcommunity");
    }, 400);
  };

  return (
    <div className="min-h-screen flex overflow-hidden" style={{ backgroundColor: "#19C319" }}>

      {/* ── Left ──────────────────────────────────── */}
      <div className="hidden lg:flex w-[28%] shrink-0 flex-col items-center justify-end pb-10 relative">
        <div className="absolute bottom-0 left-6 flex gap-2 pb-6">
          <div className="w-1 h-28 rounded-full bg-white/30" />
          <div className="w-1 h-20 rounded-full bg-white/20" />
        </div>
        <IllustrationLogin className="w-56 drop-shadow-2xl" />
      </div>

      {/* ── Right ─────────────────────────────────── */}
      <div
        className="flex-1 flex flex-col items-center justify-center bg-white relative"
        style={{ borderRadius: "3rem 0 0 3rem" }}
      >
        <div className="w-full max-w-sm px-6 py-2">
          <h1 className="text-3xl font-bold text-gray-800 mb-7 text-center tracking-tight">
            Sign In
          </h1>

          <form onSubmit={handleSignin} noValidate className="flex flex-col gap-4">
            <AuthInput
              id="email"
              label="College Email"
              type="email"
              placeholder="Enter your college mail Id"
              value={email}
              onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: "" })); }}
              error={errors.email}
            />
            <AuthInput
              id="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: "" })); }}
              error={errors.password}
            />
            <AuthInput
              id="confirm"
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              value={confirm}
              onChange={e => { setConfirm(e.target.value); setErrors(p => ({ ...p, confirm: "" })); }}
              error={errors.confirm}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl py-3 bg-brand text-white font-semibold text-base
                hover:bg-brand-dark active:bg-brand-darker transition-colors
                disabled:opacity-60 disabled:cursor-not-allowed mt-1
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
            >
              {loading ? "Creating account…" : "Sign In"}
            </button>
          </form>

          <p className="text-center mt-4 text-sm text-gray-500">
            Already an user?{" "}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-blue-500 font-medium hover:underline focus-visible:outline-none"
            >
              Try login
            </button>
          </p>

          <button
            type="button"
            onClick={handleGoogleSSO}
            disabled={loading}
            className="mt-5 w-full flex items-center justify-center gap-3
              bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-colors
              rounded-xl px-4 py-2.5 disabled:opacity-60 disabled:cursor-not-allowed
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
          >
            <img src={Google_SSO} alt="Google" className="h-5 w-auto shrink-0" />
            <span className="text-sm font-medium text-gray-700">
              Authenticate as abc@gmail.com
            </span>
          </button>
        </div>

        <p className="absolute bottom-6 text-sm text-gray-400 tracking-wide text-center px-4">
          Finding your community is just one step ahead !
        </p>
      </div>
      <div className="fixed left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
              <img src={Login_3d}/>
      </div>
    </div>
  );
}
