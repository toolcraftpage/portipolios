import { createClientFromRequest } from 'npm:@base44/sdk@0.8.40';

const API = "https://api.github.com";

export default async function(req) {
  try {
    const base44 = createClientFromRequest(req);
    const { accessToken } = await base44.asServiceRole.connectors.getConnection("github");
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "mitiku-portfolio"
    };

    const meRes = await fetch(`${API}/user`, { headers });
    if (!meRes.ok) return Response.json({ error: `GitHub auth check failed (${meRes.status})` }, { status: 502 });
    const me = await meRes.json() as any;

    const repoRes = await fetch(`${API}/user/repos?visibility=public&affiliation=owner&sort=pushed&direction=desc&per_page=10`, { headers });
    if (!repoRes.ok) return Response.json({ error: `GitHub repos request failed (${repoRes.status})` }, { status: 502 });
    const repoData = await repoRes.json() as any[];

    const repos = repoData
      .filter((r) => !r.fork && !r.archived)
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        fullName: r.full_name,
        url: r.html_url,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        updatedAt: r.pushed_at,
        homepage: r.homepage
      }));

    // Pull recent commits across the most recently active repos.
    const commitFeed: any[] = [];
    await Promise.all(repos.slice(0, 4).map(async (repo) => {
      try {
        const cRes = await fetch(`${API}/repos/${repo.fullName}/commits?per_page=3`, { headers });
        if (!cRes.ok) return;
        const commits = await cRes.json() as any[];
        for (const c of commits) {
          commitFeed.push({
            repo: repo.name,
            repoUrl: repo.url,
            sha: c.sha,
            message: c.commit?.message,
            date: c.commit?.author?.date,
            url: c.html_url,
            author: c.commit?.author?.name
          });
        }
      } catch { /* skip this repo's commits on error */ }
    }));

    commitFeed.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const activity = commitFeed.slice(0, 10);

    return Response.json({ repos, activity });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}