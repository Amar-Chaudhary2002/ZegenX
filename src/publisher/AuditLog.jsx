import { useEffect, useState } from "react";
import { auditDate } from "./auditDate";
import { request } from "./publisherApi";

const timeFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", second: "2-digit",
});
const labels = { committed: "Committed", failed: "Failed", unconfirmed: "Unconfirmed" };

export default function AuditLog({ session }) {
  const [date, setDate] = useState(() => auditDate());
  const [refresh, setRefresh] = useState(0);
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (!date) return;
    const controller = new AbortController();
    request({ signal: controller.signal }, "?audit=" + encodeURIComponent(date))
      .then(({ records }) => setResult({ date, refresh, records }))
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ date, refresh, error: error.message });
      });
    return () => controller.abort();
  }, [date, refresh]);

  const current = result?.date === date && result.refresh === refresh ? result : null;
  const records = current?.records ?? [];
  return (
    <main className="workspace bulk-workspace">
      <div className="workspace-heading"><div><h1>Publishing audit log</h1>
        <p>{session.branch} · India Standard Time</p></div></div>
      <div className="panel bulk-panel">
        <div className="page-starts">
          <label>Date <input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
          <button className="button secondary" disabled={!date} onClick={() => setRefresh((value) => value + 1)}>Refresh</button>
        </div>
        {date && !current && <p role="status">Loading audit log…</p>}
        {current?.error && <p className="notice error" role="alert">{current.error}</p>}
        {current?.records && (
          <>
            <div className="audit-totals">
              <div><strong>{records.length}</strong> Attempts</div>
              {Object.entries(labels).map(([status, label]) => (
                <div key={status}><strong>{records.filter((record) => record.status === status).length}</strong> {label}</div>
              ))}
            </div>
            <p>Committed means GitHub accepted the post. Check Netlify for its deployment result.</p>
            {records.length > 0 ? <div className="audit-table">
              <table>
                <thead><tr><th>Time</th><th>Article</th><th>Result</th><th>Details</th></tr></thead>
                <tbody>{records.map((record) => (
                  <tr key={record.id}>
                    <td>{timeFormat.format(new Date(record.attemptedAt))}</td>
                    <td>{record.title || record.slug || "Article attempt"}</td>
                    <td>{labels[record.status]}</td>
                    <td>{record.commitUrl ? <a href={record.commitUrl} target="_blank" rel="noreferrer">View commit</a> : record.error}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div> : <p>No dashboard publishing attempts on this date.</p>}
          </>
        )}
      </div>
    </main>
  );
}
