import { useEffect, useState } from "react";
import { Github, Star, GitCommit, ArrowUpRight, AlertCircle } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function GithubActivity() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await base44.functions.invoke("getGithubActivity", {});
        if (!active) return;
        if (res?.data?.repos?.length >= 0) {
          setData(res.data);
        } else {
          setError(res?.data?.error || "Unable to load GitHub activity.");
        }
      } catch (e) {
        if (active) setError(e?.message || "Unable to load GitHub activity.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, []);

  if (loading) {
    return (
      <div className="github-activity loading">
        <span><AlertCircle size={16} /> Fetching latest repositories and commits…</span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="repo-placeholder">
        <span>github/status</span>
        <b>Activity temporarily unavailable</b>
        <p>{error || "Repository data could not be loaded right now."}</p>
      </div>
    );
  }

  const { repos = [], activity = [] } = data;
  if (!repos.length) {
    return (
      <div className="repo-placeholder">
        <span>github/status</span>
        <b>No public repositories found</b>
        <p>Public repositories will appear here once available on the connected account.</p>
      </div>
    );
  }

  return (
    <div className="github-activity">
      <div className="repos-grid">
        {repos.map((repo) => (
          <a key={repo.name} className="repo-card" href={repo.url} target="_blank" rel="noreferrer">
            <div className="repo-card-head">
              <Github size={16} />
              <span className="repo-name">{repo.name}</span>
            </div>
            <p className="repo-desc">{repo.description || "No description provided."}</p>
            <div className="repo-meta">
              {repo.language && <span className="repo-lang">{repo.language}</span>}
              <span className="repo-stars"><Star size={13} /> {repo.stars}</span>
              <span className="repo-date">{formatDate(repo.updatedAt)}</span>
            </div>
          </a>
        ))}
      </div>

      {activity.length > 0 && (
        <div className="commit-feed">
          <span className="eyebrow">Recent commits</span>
          <ul>
            {activity.map((c) => (
              <li key={c.sha}>
                <a href={c.url} target="_blank" rel="noreferrer" className="commit-item">
                  <GitCommit size={15} />
                  <span className="commit-msg">{firstLine(c.message)}</span>
                  <span className="commit-repo">{c.repo}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function firstLine(msg) { return (msg || "").split("\n")[0]; }
function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}