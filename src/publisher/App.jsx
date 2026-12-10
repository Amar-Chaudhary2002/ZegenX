import { useEffect, useState } from "react";
import { acceptInvite, login, logout, recoverPassword, requestPasswordRecovery } from "@netlify/identity";
import { ArrowUpRight, CheckCircle2, FileText, ImagePlus, LogOut, Upload, X } from "lucide-react";
import { IMAGE_TYPES, MAX_DRAFT_BYTES, MAX_HERO_BYTES, parseBody, slugFromTitle, toArticle } from "./draft";
import logo from "../assets/zegenx-logo.webp";

const ENDPOINT = "/.netlify/functions/blog-publisher";
const EMPTY_DRAFT = { title: "", body: "", tag: "", author: "", date: "", slug: "", excerpt: "", imgAlt: "" };

async function request(options) {
  const response = await fetch(ENDPOINT, options);
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error("Publishing is unavailable here. Open your team's Netlify dashboard link.");
  }
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error || "The dashboard could not complete the request.");
    error.status = response.status;
    throw error;
  }
  return data;
}

async function loadSession() {
  try {
    return { session: await request(), issue: "" };
  } catch (error) {
    return { session: null, issue: error.status === 401 ? "" : error.message };
  }
}

async function prepareImage(file) {
  if (!Object.hasOwn(IMAGE_TYPES, file.type)) throw new Error("Choose a PNG, JPEG, WebP, GIF or AVIF image.");
  if (!file.size) throw new Error("The image is empty.");
  if (file.size <= MAX_HERO_BYTES) return file;
  if (!["image/png", "image/jpeg"].includes(file.type) || file.size > 25 * 1024 * 1024) {
    throw new Error("Choose an image under 4 MiB. PNG and JPEG files up to 25 MiB can be resized here.");
  }
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 2200 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const webp = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.86));
    if (!webp || webp.type !== "image/webp" || webp.size > MAX_HERO_BYTES) {
      throw new Error("This image could not fit within the upload limit. Choose a smaller image.");
    }
    return new File([webp], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" });
  } finally {
    bitmap.close();
  }
}

function AuthForm({ callback, error, onSignedIn }) {
  const [mode, setMode] = useState(callback?.type ?? "login");
  const [status, setStatus] = useState(error);
  const [busy, setBusy] = useState(false);
  const newPassword = mode === "invite" || mode === "recovery";
  const title = {
    invite: "Accept your invitation", recovery: "Choose a new password",
    reset: "Reset your password", login: "Sign in to publish",
  }[mode];

  async function submit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setBusy(true);
    setStatus("");
    try {
      if (mode === "reset") {
        await requestPasswordRecovery(values.get("email"));
        setStatus("Check your inbox for a password reset link.");
        return;
      }
      if (newPassword) {
        const password = values.get("password");
        if (mode === "invite") await acceptInvite(callback.token, password);
        else await recoverPassword(callback.token, password);
        setMode("login");
        setStatus("Password saved. Sign in with your email and new password.");
      } else {
        await login(values.get("email"), values.get("password"));
        await onSignedIn();
      }
    } catch (err) {
      const responseStatus = err.status ?? err.cause?.status;
      if (responseStatus === 429) {
        setStatus("Too many requests. Wait 15 minutes before requesting another link.");
      } else if (mode === "login") {
        setStatus("Sign-in failed. Check your email and password.");
      } else if (newPassword && /weak password|password.*(?:length|characters|strength|too short|must)/i.test(err.message)) {
        setStatus("Netlify rejected this password. Try a longer password with a mix of characters.");
      } else if (newPassword && /token|expir/i.test(err.message)) {
        setStatus(mode === "invite"
          ? "This invitation is invalid, expired, or already used. Ask your administrator for a new invitation."
          : "This reset link is invalid, expired, or already used. Request a new link. If you've never signed in, use your invitation email.");
      } else {
        setStatus(newPassword
          ? "Netlify could not save the password. Use the newest email link. If this is your first sign-in, open your invitation email."
          : "Could not send the reset email. Check that you entered the email address your administrator invited.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <form key={mode} className="panel auth" onSubmit={submit} aria-label={title}>
        <h1>{title}</h1>
        {mode === "login" && <p>Use the email address your team administrator invited.</p>}
        {!newPassword && <label>Email<input name="email" type="email" autoComplete="email" required /></label>}
        {mode !== "reset" && <label>{newPassword ? "New password" : "Password"}
          <input name="password" type="password" autoComplete={newPassword ? "new-password" : "current-password"}
            minLength={newPassword ? 8 : undefined} required />
        </label>}
        {status && <p role="status" className="notice">{status}</p>}
        <button className="button primary" disabled={busy}>{busy ? "Please wait…" : {
          invite: "Set password", recovery: "Save password", reset: "Send reset link", login: "Sign in",
        }[mode]}</button>
        {mode === "login" && <button type="button" className="text-button" onClick={() => { setStatus(""); setMode("reset"); }}>
          Forgot password?
        </button>}
        {newPassword && <button type="button" className="text-button" onClick={() => { setStatus(""); setMode("reset"); }}>
          Request a password reset
        </button>}
        {mode !== "login" && <button type="button" className="text-button" onClick={() => { setStatus(""); setMode("login"); }}>
          Back to sign in
        </button>}
      </form>
    </main>
  );
}

function ArticlePreview({ draft, imageUrl }) {
  const blocks = parseBody(draft.body);
  const excerpt = draft.excerpt.trim() || blocks.find((block) => block.type === "p")?.text;
  return (
    <article className="preview">
      <div className="preview-meta">{[draft.tag, draft.date, draft.author].filter(Boolean).join(" · ")}</div>
      <h2>{draft.title || "Untitled article"}</h2>
      {excerpt && <p className="preview-excerpt">{excerpt}</p>}
      {imageUrl && <img src={imageUrl} alt={draft.imgAlt} />}
      {blocks.map((block, index) => {
        const Tag = block.type;
        return (
          <Tag key={index}>
            {block.items ? block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>) : block.text}
          </Tag>
        );
      })}
    </article>
  );
}

function Composer({ session }) {
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [hero, setHero] = useState(null);
  const [preparing, setPreparing] = useState(false);
  const [preview, setPreview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [lockedPath, setLockedPath] = useState("");
  const slug = draft.slug.trim() || slugFromTitle(draft.title);
  const wordCount = draft.body.trim() ? draft.body.trim().split(/\s+/).length : 0;

  useEffect(() => () => {
    if (hero) URL.revokeObjectURL(hero.url);
  }, [hero]);

  function field(name) {
    return {
      value: draft[name],
      onChange: (event) => {
        const value = event.target.value;
        setDraft((current) => ({ ...current, [name]: value }));
      },
    };
  }

  function pasteArticle(event) {
    const html = event.clipboardData.getData("text/html");
    const plain = event.clipboardData.getData("text/plain");
    if (!html || !plain) return;
    const template = document.createElement("template");
    template.innerHTML = html;
    const headings = new Map(Array.from(template.content.querySelectorAll("h1, h2, h3"), (heading) => [
      heading.textContent.trim(), heading.tagName === "H3" ? "### " : "## ",
    ]));
    if (!headings.size) return;
    const formatted = plain.split(/\r?\n/).map((line) => {
      const prefix = headings.get(line.trim());
      return prefix ? prefix + line.trim() : line;
    }).join("\n");
    if (formatted === plain) return;
    event.preventDefault();
    const editor = event.currentTarget;
    const { selectionStart, selectionEnd } = editor;
    setDraft((current) => ({
      ...current,
      body: current.body.slice(0, selectionStart) + formatted + current.body.slice(selectionEnd),
    }));
    requestAnimationFrame(() => editor.setSelectionRange(selectionStart + formatted.length, selectionStart + formatted.length));
  }

  async function selectImage(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    setPreparing(true);
    try {
      const ready = await prepareImage(file);
      setHero({ file: ready, url: URL.createObjectURL(ready), optimized: ready !== file });
    } catch (err) {
      setError(err.message);
    } finally {
      setPreparing(false);
    }
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (busy || preparing) return;
    setBusy(true);
    setResult(null);
    try {
      toArticle(draft, hero?.file.type);
      const body = JSON.stringify(draft);
      if (new Blob([body]).size > MAX_DRAFT_BYTES) throw new Error("The article exceeds the dashboard's text limit.");
      const upload = new FormData();
      upload.set("draft", body);
      if (hero) upload.set("hero", hero.file);
      const published = await request({ method: "POST", body: upload });
      setResult(published);
      setLockedPath(slug);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="workspace">
      <div className="workspace-heading">
        <div><h1>New article</h1><p>Paste your blog, add a hero image, and publish it to Insights.</p></div>
        <a className="button secondary" href="/insights" target="_blank" rel="noreferrer">View Insights <ArrowUpRight size={16} /></a>
      </div>
      <form className="composer" onSubmit={submit} noValidate>
        <section className="panel editor" aria-label="Article editor">
          <header className="panel-header">
            <div className="panel-title"><FileText size={18} /><h2>Article</h2></div>
            <div className="switcher" role="group" aria-label="Editor mode">
              <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)}>Write</button>
              <button type="button" aria-pressed={preview} onClick={() => setPreview(true)}>Preview</button>
            </div>
          </header>
          {preview ? <ArticlePreview draft={draft} imageUrl={hero?.url} /> : (
            <div className="editor-fields">
              <label>Title <input {...field("title")} placeholder="Enter your blog title" required /></label>
              <label className="body-label">Article text
                <textarea {...field("body")} onPaste={pasteArticle} placeholder="Paste your blog here…" required />
              </label>
              <div className="editor-help"><span>Use blank lines for paragraphs, ## for headings, and - for bullets.</span>
                <span>{wordCount.toLocaleString()} {wordCount === 1 ? "word" : "words"}</span>
              </div>
            </div>
          )}
        </section>
        <aside className="sidebar" aria-label="Publishing details">
          <section className="panel details">
            <h2>Article details</h2>
            <label>Category <input {...field("tag")} placeholder="e.g. Technology" required /></label>
            <label>Author <input {...field("author")} placeholder="Author name" required /></label>
            <label>Publication date <input {...field("date")} type="date" required /></label>
            <details>
              <summary>Excerpt and URL</summary>
              <label>Excerpt <textarea {...field("excerpt")} placeholder="Uses your first paragraph by default" rows={3} /></label>
              <label>URL slug <input {...field("slug")} placeholder={slugFromTitle(draft.title) || "Created from the title"} /></label>
            </details>
          </section>
          <section className="panel details hero">
            <div className="panel-title spread"><h2>Hero image</h2><span>Optional</span></div>
            {hero && (
              <div className="hero-preview">
                <img src={hero.url} alt={draft.imgAlt} />
                <button type="button" aria-label="Remove hero image" disabled={preparing || busy} onClick={() => setHero(null)}>
                  <X size={17} />
                </button>
              </div>
            )}
            <label className="upload">
              <ImagePlus size={21} />
              <span>{preparing ? "Preparing image…" : hero ? "Replace image" : "Choose an image"}</span>
              <input type="file" accept={Object.keys(IMAGE_TYPES).join(",")} onChange={selectImage} disabled={preparing || busy} />
            </label>
            {hero && <label>Image description <input {...field("imgAlt")} required placeholder="Describe what the image shows" /></label>}
            {hero && <small>{hero.file.name}{hero.optimized ? " · Resized to fit the upload limit" : ""}</small>}
          </section>
        </aside>
        <section className="panel publish-bar" aria-label="Publish article">
          <div><strong>Publishing to</strong> <span className="branch">{session.branch}</span>
            {slug && <p>/insights/{slug}</p>}
          </div>
          <button className="button primary" disabled={busy || preparing || (Boolean(lockedPath) && lockedPath === slug)}>
            <Upload size={17} /> {busy ? "Publishing…" : "Publish article"}
          </button>
          {error && <p className="notice error" role="alert">{error}</p>}
          {result && (
            <div className="notice success" role="status">
              <CheckCircle2 size={19} />
              <div>Committed to <strong>{result.branch}</strong>. Check Netlify for the build result.
                <p><a href={result.commitUrl} target="_blank" rel="noreferrer">View GitHub commit <ArrowUpRight size={14} /></a>
                  <span>{result.articlePath}</span>
                </p>
              </div>
            </div>
          )}
        </section>
      </form>
    </main>
  );
}

export default function App({ callback, callbackError }) {
  const requiresPassword = Boolean(callback?.token);
  const [{ session, issue }, setIdentity] = useState({ session: null, issue: "" });
  const [loading, setLoading] = useState(!requiresPassword);

  async function refreshSession() {
    setIdentity(await loadSession());
    setLoading(false);
  }

  useEffect(() => {
    if (requiresPassword) return;
    let active = true;
    loadSession().then((identity) => {
      if (!active) return;
      setIdentity(identity);
      setLoading(false);
    });
    return () => { active = false; };
  }, [requiresPassword]);

  async function signOut() {
    try { await logout(); } finally { location.assign("/publisher/"); }
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="/publisher/"><img src={logo} alt="ZeGenX" /><span>Blog publisher</span></a>
          {session && <div className="account"><span>{session.email}</span>
            <button type="button" className="button secondary signout" onClick={signOut}><LogOut size={16} /> Sign out</button>
          </div>}
        </div>
      </header>
      {loading ? <main className="auth-shell" role="status">Checking your session…</main>
        : session ? <Composer session={session} />
          : issue ? <main className="auth-shell"><div className="panel auth"><h1>Dashboard unavailable</h1>
            <p role="alert">{issue}</p>
            <button className="button primary" onClick={() => { setLoading(true); refreshSession(); }}>Check again</button>
            <button className="button secondary" onClick={signOut}>Back to sign in</button>
          </div></main>
            : <AuthForm callback={callback} error={callbackError} onSignedIn={refreshSession} />}
    </>
  );
}
