import { useEffect, useId, useRef, useState } from "react";
import { IMAGE_TYPES } from "./draft";
import { draftsFromPages } from "./pdfDrafts";
import { prepareImage, submitDraft } from "./publisherApi";

function Thumbnail({ file }) {
  const image = useRef(null);
  useEffect(() => {
    const url = URL.createObjectURL(file);
    image.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return <img className="pdf-thumbnail" ref={image} alt="Selected hero image" />;
}

function DraftCard({ draft, images, disabled, change, split }) {
  const textarea = useRef(null);
  const [imageError, setImageError] = useState("");
  const [loadingImage, setLoadingImage] = useState(false);
  const { status, result } = draft;
  const locked = disabled || loadingImage || status === "committed" || status === "unconfirmed";

  function field(name) {
    return { value: draft[name] ?? "", onChange: (event) => change({ [name]: event.target.value }) };
  }

  async function replaceImage(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    setImageError("");
    setLoadingImage(true);
    change({ imagePending: true });
    try {
      change({ hero: await prepareImage(file) });
    } catch (error) {
      setImageError(error.message);
    } finally {
      change({ imagePending: false });
      setLoadingImage(false);
    }
  }

  return (
    <details className="panel pdf-draft">
      <summary>{draft.title || "Untitled article"} <small>{draft.sourceName && draft.sourceName + " · "}Pages {draft.first}–{draft.last}</small>
        {status && <span className="branch">{status === "committed" ? "Committed" : status === "failed" ? "Failed" : "Unconfirmed"}</span>}
      </summary>
      <fieldset disabled={locked}>
        <label className="check-label"><input type="checkbox" checked={draft.selected} onChange={(event) => change({ selected: event.target.checked })} />
          Include this article
        </label>
        <label>Title <input {...field("title")} /></label>
        <label>Article text <textarea rows={9} ref={textarea} {...field("body")} /></label>
        <button type="button" className="button secondary" onClick={() => split(textarea.current.selectionStart)}>Split at cursor</button>
        <div className="optional-details">
          <label>Category (optional) <input {...field("tag")} /></label>
          <label>Author (optional) <input {...field("author")} /></label>
          <label>Publication date (optional) <input {...field("date")} type="date" /></label>
          <label>URL slug (optional) <input {...field("slug")} /></label>
        </div>
        {(draft.metaTitle !== undefined || draft.metaDescription !== undefined) && <div className="optional-details">
          <label>SEO title <input {...field("metaTitle")} /></label>
          <label>Meta description <textarea rows={3} {...field("metaDescription")} /></label>
        </div>}
        {draft.hero && <Thumbnail file={draft.hero} />}
        <label>Hero image from import
          <select value={images.find(({ file }) => file === draft.hero)?.id ?? (draft.hero ? "uploaded" : "")}
            onChange={(event) => change({ hero: images.find(({ id }) => id === event.target.value)?.file ?? null })}>
            <option value="">No image</option>
            {draft.hero && !images.some(({ file }) => file === draft.hero) && <option value="uploaded">Uploaded image</option>}
            {images.map(({ id, page, label, file }) => <option key={id} value={id}>{label || "Page " + page + " · " + file.name}</option>)}
          </select>
        </label>
        <label>{loadingImage ? "Preparing image…" : "Upload a replacement image (optional)"}
          <input type="file" accept={Object.keys(IMAGE_TYPES).join(",")} onChange={replaceImage} />
        </label>
        {draft.hero && <label>Image description (optional) <input {...field("imgAlt")} /></label>}
        {imageError && <p role="alert" className="notice error">{imageError}</p>}
      </fieldset>
      {result && <div className={"notice " + (status === "committed" ? "success" : "error")}>
        {result.commitUrl
          ? <a href={result.commitUrl} rel="noreferrer" target="_blank">View GitHub commit</a>
          : result.message}
        {result.auditWarning && <p>{result.auditWarning}</p>}
      </div>}
    </details>
  );
}

function pageStarts(value, count) {
  const parts = value.split(",").map((part) => part.trim());
  if (parts.some((part) => !/^\d+$/.test(part))) throw new Error("Enter page numbers separated by commas.");
  const pages = parts.map(Number);
  if (pages[0] !== 1 || pages.some((page, index) => page > count || (index && page <= pages[index - 1]))) {
    throw new Error("Start at page 1 and list each article's first page in increasing order.");
  }
  return pages;
}

export default function BatchPublisher({ session }) {
  const uploadId = useId();
  const [source, setSource] = useState(null);
  const [starts, setStarts] = useState("");
  const [drafts, setDrafts] = useState([]);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const [importing, setImporting] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const eligible = drafts.filter((draft) => draft.selected && !["committed", "unconfirmed"].includes(draft.status));
  const completed = drafts.some((draft) => draft.status === "committed" || draft.status === "unconfirmed");
  const images = source ? [...(source.externalImages ?? []), ...source.pages.flatMap((page) => page.images)] : [];
  const pagesWithoutText = source?.pages.filter((page) => !page.lines.length).map((page) => page.number) ?? [];

  function replaceDrafts(result, pages) {
    setDrafts(draftsFromPages(result.pages, pages, result.externalImages).map((draft) => ({ ...draft, selected: true })));
  }

  async function importFiles(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    setImporting(true);
    try {
      let result;
      if (/\.zip$/i.test(file.name)) {
        setProgress("Opening " + file.name + "…");
        const { readArchive } = await import("./readArchive");
        result = await readArchive(file, setProgress);
      } else {
        const { readPdf } = await import("./readPdf");
        result = await readPdf(file, (page, total) => setProgress("Reading page " + page + " of " + total + "…"));
      }
      setSource(result);
      setStarts(result.starts.join(", "));
      replaceDrafts(result, result.starts);
      setProgress(file.name + " · " + (result.pdfCount ? result.pdfCount + " PDFs · " : "") + result.pages.length + " pages");
    } catch (err) {
      setError(err.message || "The PDF could not be read.");
      setProgress("");
    } finally {
      setImporting(false);
    }
  }

  function resplit() {
    try {
      replaceDrafts(source, pageStarts(starts, source.pages.length));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function change(id, updates) {
    setDrafts((current) => current.map((draft) => draft.id === id ? { ...draft, ...updates } : draft));
  }

  function split(draft, position) {
    const start = draft.body.lastIndexOf("\n", Math.max(0, position - 1)) + 1;
    const before = draft.body.slice(0, start).trimEnd();
    const [title, ...rest] = draft.body.slice(start).trim().split("\n");
    if (!before || !title || !rest.some((line) => line.trim())) {
      setError("Put the cursor on the next article’s title line, with article text above and below it.");
      return;
    }
    setError("");
    const next = {
      id: crypto.randomUUID(), first: draft.first, last: draft.last,
      title: title.replace(/^#{1,3}\s+/, ""), body: rest.join("\n").trim(),
      hero: null, selected: true,
    };
    setDrafts((current) => current.flatMap((entry) => entry.id === draft.id
      ? [{ ...entry, body: before, status: undefined, result: undefined }, next]
      : [entry]));
  }

  async function publishSelected() {
    setError("");
    setPublishing(true);
    try {
      for (const [index, draft] of eligible.entries()) {
        setProgress("Submitting article " + (index + 1) + " of " + eligible.length + "…");
        const { title, body, tag, author, date, slug, imgAlt, metaTitle, metaDescription, hero } = draft;
        try {
          const result = await submitDraft({ title, body, tag, author, date, slug, imgAlt, metaTitle, metaDescription }, hero);
          change(draft.id, { status: "committed", result, selected: false });
        } catch (err) {
          change(draft.id, { status: err.unconfirmed ? "unconfirmed" : "failed", result: { message: err.message } });
          if (err.status === 401 || err.status === 403) {
            setError("Publishing stopped because your session no longer has access. Sign in again before retrying.");
            break;
          }
        }
      }
      setProgress("");
    } finally {
      setPublishing(false);
    }
  }

  return (
    <main className="workspace bulk-workspace">
      <div className="workspace-heading"><div><h1>Import blogs from PDF or ZIP</h1>
        <p>Review the suggested article breaks, text, and hero images before publishing.</p></div></div>
      <div className="panel bulk-panel">
        <label htmlFor={uploadId}>Choose a PDF or ZIP</label>
        <input id={uploadId} type="file" accept="application/pdf,.pdf,.zip,application/zip" onChange={importFiles} disabled={importing || publishing} />
        {progress && <p role="status">{progress}</p>}
        {pagesWithoutText.length > 0 && <p className="notice">
          No selectable text on pages {pagesWithoutText.join(", ")}. Check these pages against the original.
        </p>}
        {source?.warnings?.length > 0 && <ul className="notice">
          {source.warnings.map((warning, index) => <li key={index}>{warning}</li>)}
        </ul>}
        {source && <div className="page-starts">
          <label>First page of each article <input value={starts} onChange={(event) => setStarts(event.target.value)}
            disabled={completed || publishing || importing} /></label>
          <button type="button" className="button secondary" onClick={resplit} disabled={completed || publishing || importing}>
            Apply page breaks
          </button>
        </div>}
        {error && <p role="alert" className="notice error">{error}</p>}
      </div>
      {drafts.length > 0 && (
        <>
          <div className="batch-results" role="status">
            {drafts.length} drafts · {drafts.filter(({ hero }) => hero).length} with images
            {" · "}{drafts.filter(({ status }) => status === "committed").length} committed
            {" · "}{drafts.filter(({ status }) => status === "failed").length} failed
            {" · "}{drafts.filter(({ status }) => status === "unconfirmed").length} unconfirmed
          </div>
          <div className="batch-list">
            {drafts.map((draft) => <DraftCard key={draft.id} draft={draft} images={images} disabled={publishing || importing}
              change={(updates) => change(draft.id, updates)} split={(position) => split(draft, position)} />)}
          </div>
          <div className="panel publish-bar">
            <div><strong>Publishing to</strong> <span className="branch">{session.branch}</span>
              <p>Keep this page open while the dashboard submits each selected article.</p></div>
            <button type="button" className="button primary" onClick={publishSelected}
              disabled={!eligible.length || publishing || importing || drafts.some((draft) => draft.imagePending)}>
              {publishing ? "Publishing…" : "Publish selected (" + eligible.length + ")"}
            </button>
          </div>
        </>
      )}
    </main>
  );
}
