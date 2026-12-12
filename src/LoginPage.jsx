import { useRef, useState } from "react";
import { login } from "./api.js";
import "./login.css";

function Icon({ name, ...props }) {
  const paths = {
    document: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></>,
    user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
    eyeOff: <><path d="m3 3 18 18M10.5 6.1A12 12 0 0 1 12 6c6.5 0 10 6 10 6a15 15 0 0 1-3 3.5M6.2 7.6A15 15 0 0 0 2 12s3.5 6 10 6a11 11 0 0 0 4.2-.8"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    alert: <><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}

export default function LoginPage({ onAuthenticated }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;
    if (!username.trim() || !password) {
      setError("Enter your username and password.");
      return;
    }
    submitting.current = true;
    setBusy(true);
    setError("");
    try {
      await login(username.trim(), password);
      setPassword("");
      onAuthenticated();
    } catch (err) {
      setError(err?.message || "Unable to sign in. Please try again.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <main className="review-login">
      <div className="review-login__shell">
        <section className="review-login__form-side" aria-labelledby="review-login-title">
          <div className="review-login__form-wrap">
            <span className="review-login__brand"><Icon name="document"/> Azure Markdown Reviewer</span>
            <p className="review-login__kicker">REVIEWER ACCESS</p>
            <h2 id="review-login-title">Login</h2>
            <p className="review-login__subtitle">Welcome back. Sign in to your review workspace.</p>
            <form onSubmit={handleSubmit} aria-busy={busy}>
              <label htmlFor="review-login-username">Email address or username</label>
              <div className="review-login__field"><Icon name="user"/><input id="review-login-username" name="username" autoComplete="username" placeholder="Enter your username" value={username} onChange={e => { setUsername(e.target.value); setError(""); }} required disabled={busy}/></div>
              <label htmlFor="review-login-password">Password</label>
              <div className="review-login__field"><Icon name="lock"/><input id="review-login-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={e => { setPassword(e.target.value); setError(""); }} required disabled={busy}/><button className="review-login__reveal" type="button" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}><Icon name={showPassword ? "eyeOff" : "eye"}/></button></div>
              {error && <div className="review-login__error" role="alert"><Icon name="alert"/><span>{error}</span></div>}
              <button className="review-login__submit" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}{busy ? <span className="review-login__spinner" aria-hidden="true"/> : <Icon name="arrow"/>}</button>
            </form>
            <div className="review-login__note"><Icon name="lock"/><span>Use your assigned reviewer credentials.</span></div>
          </div>
          <footer className="review-login__footer">Azure Markdown Reviewer <span>·</span> Document review workspace</footer>
        </section>
        <section className="review-login__art" aria-label="Document review illustration">
          <img src={new URL("./login-illustration.svg", import.meta.url).href} alt="A reviewer at a desk comparing documents on a computer"/>
        </section>
      </div>
    </main>
  );
}
