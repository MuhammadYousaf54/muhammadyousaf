import { useEffect, useState } from "react";
import { Github as GithubIcon, Star, GitFork, Eye, ArrowUpRight } from "lucide-react";
import Badge from "../ui/Badge";
import GlassCard from "../ui/GlassCard";
import Reveal3D from "../ui/Reveal3D";
import Section from "../ui/Section";

export const githubFallback = {
  login: "MuhammadYousaf54",
  name: "Muhammad Yousaf Manzoor",
  bio: "MERN Stack Developer | Next.js | TypeScript | MongoDB | Blockchain",
  avatar_url: "https://avatars.githubusercontent.com/u/124269177?v=4",
  html_url: "https://github.com/MuhammadYousaf54",
  public_repos: 15,
  followers: 1,
  following: 5,
  public_gists: null,
  isSnapshot: true,
  repos: [
    { id: "Mern-Stack-Ecommerce-2024", name: "Mern-Stack-Ecommerce-2024", description: "A TypeScript MERN stack e-commerce application.", html_url: "https://github.com/MuhammadYousaf54/Mern-Stack-Ecommerce-2024", language: "TypeScript" },
    { id: "textutiils-words-counter-and-speaks", name: "textutiils-words-counter-and-speaks", description: "A JavaScript word counter and text-to-speech tool.", html_url: "https://github.com/MuhammadYousaf54/textutiils-words-counter-and-speaks", language: "JavaScript" },
    { id: "donation-dapp", name: "donation-dapp", description: "A donation dApp for sending Ether to its owner.", html_url: "https://github.com/MuhammadYousaf54/donation-dapp", language: "JavaScript" },
    { id: "inoteBook--save-your-notes-on-clouds-with-sighn-up-and-login", name: "inoteBook--save-your-notes-on-clouds-with-sighn-up-and-login", description: "A React and MongoDB notes app with sign-up and login.", html_url: "https://github.com/MuhammadYousaf54/inoteBook--save-your-notes-on-clouds-with-sighn-up-and-login", language: "JavaScript" },
    { id: "newsapp", name: "newsapp", description: "A news app for browsing current stories by category.", html_url: "https://github.com/MuhammadYousaf54/newsapp", language: "JavaScript" },
    { id: "Ecommerce--backend", name: "Ecommerce--backend", description: "Backend project for an e-commerce application.", html_url: "https://github.com/MuhammadYousaf54/Ecommerce--backend", language: "JavaScript" },
  ],
};

export async function githubInfoLoader() {
  const username = process.env.GITHUB_USERNAME || "Muhammadyousaf54";
  const headers = {
    Accept: "application/vnd.github+json",
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  };
  const [profileResponse, reposResponse] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { headers }),
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30`, { headers }),
  ]);
  if (!profileResponse.ok || !reposResponse.ok) {
    throw new Error(`GitHub API request failed (${profileResponse.status}/${reposResponse.status})`);
  }
  const [profile, repos] = await Promise.all([profileResponse.json(), reposResponse.json()]);
  return { ...profile, repos };
}

export default function Github({ data }) {
  const initialData = data || githubFallback;
  const [githubData, setGithubData] = useState(initialData);
  const [loading, setLoading] = useState(!data);
  const [loadError, setLoadError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (data) {
      setGithubData(data);
      setLoading(false);
      setLoadError(false);
      return undefined;
    }

    const controller = new AbortController();
    const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "Muhammadyousaf54";
    setLoading(true);
    setLoadError(false);

    Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers: { Accept: "application/vnd.github+json" }, signal: controller.signal }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30`, { headers: { Accept: "application/vnd.github+json" }, signal: controller.signal }),
    ])
      .then(async ([profileResponse, reposResponse]) => {
        if (!profileResponse.ok || !reposResponse.ok) throw new Error("GitHub API request failed");
        const [profile, repos] = await Promise.all([profileResponse.json(), reposResponse.json()]);
        setGithubData({ ...profile, repos });
      })
      .catch((error) => {
        if (error.name !== "AbortError") setLoadError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [data, retryCount]);

  if (!githubData) {
    return <main className="relative z-10 flex min-h-[65vh] items-center justify-center px-4 text-center text-muted">
      <div className="max-w-md">
        <GithubIcon size={30} className="mx-auto mb-4 text-mint" aria-hidden="true" />
        <h1 className="text-xl font-semibold text-text">{loading ? "Loading GitHub profile…" : "GitHub profile is temporarily unavailable"}</h1>
        <p className="mt-3 text-sm leading-6">{loadError ? "GitHub may be rate limiting requests or unavailable right now. Try again in a moment, or open the profile directly." : "Connecting to GitHub to load the profile and recent repositories."}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {!loading && <button type="button" onClick={() => setRetryCount((count) => count + 1)} className="rounded-xl border border-brand/30 px-4 py-2 text-sm font-medium text-mint transition hover:bg-brand/10">Try again</button>}
          <a href="https://github.com/Muhammadyousaf54" target="_blank" rel="noreferrer" className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-bg transition hover:bg-mint">Open GitHub profile</a>
        </div>
      </div>
    </main>;
  }

  const dataToRender = githubData;
  const stats = [[dataToRender.public_repos, "Repositories"], [dataToRender.followers, "Followers"], [dataToRender.following, "Following"], [dataToRender.public_gists, "Gists"]].filter(([value]) => value !== null && value !== undefined);
  return (
    <main className="relative z-10 min-h-screen bg-transparent text-text">
      <Section className="pt-12 sm:pt-16">
        <GlassCard className="grid items-center gap-7 p-5 sm:p-8 md:grid-cols-[auto_1fr] md:gap-10">
          <img src={dataToRender.avatar_url} alt="GitHub profile avatar" className="mx-auto h-28 w-28 rounded-2xl border border-brand/25 object-cover shadow-[0_0_32px_rgba(61,220,151,.12)] sm:h-36 sm:w-36 md:mx-0 md:h-44 md:w-44" />
          <div className="text-center md:text-left">
            <Badge className="mb-4">GitHub profile</Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">{dataToRender.name || dataToRender.login}</h1>
            {dataToRender.bio && <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted md:mx-0 sm:text-base">{dataToRender.bio}</p>}
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              {stats.map(([value, label]) => <div key={label} className="rounded-xl border border-white/10 bg-bg/50 p-3"><p className="font-mono text-xl font-semibold text-mint">{value ?? 0}</p><p className="mt-1 text-[10px] uppercase tracking-wider text-muted">{label}</p></div>)}
            </div>
            <a href={dataToRender.html_url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-bg transition hover:bg-mint"><GithubIcon size={17} aria-hidden="true" /> Visit GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </GlassCard>
      </Section>

      <Section eyebrow="Open source" title={`Repositories (${dataToRender.repos?.length || 0})`} description="Selected public repositories from the GitHub profile.">
        {dataToRender.repos?.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dataToRender.repos.map((repo, index) => <Reveal3D key={repo.id} as="a" href={repo.html_url} target="_blank" rel="noreferrer" index={index} className="block h-full">
            <GlassCard className="group flex h-full flex-col p-5 transition-colors hover:border-brand/35 hover:bg-surface-2/80">
              <div className="mb-3 flex items-start justify-between gap-3"><h2 className="line-clamp-2 font-semibold text-text transition-colors group-hover:text-mint">{repo.name}</h2><GithubIcon size={18} className="shrink-0 text-muted" aria-hidden="true" /></div>
              <p className="mb-4 flex-1 text-sm leading-6 text-muted">{repo.description || "No description available"}</p>
              {repo.language && <Badge className="mb-4 self-start">{repo.language}</Badge>}
              <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-3 font-mono text-xs text-muted">
                {!dataToRender.isSnapshot && <>
                  <span className="inline-flex items-center gap-1.5"><Star size={13} className="text-warm" aria-hidden="true" />{repo.stargazers_count}</span>
                  <span className="inline-flex items-center gap-1.5"><GitFork size={13} className="text-brand" aria-hidden="true" />{repo.forks_count}</span>
                  <span className="inline-flex items-center gap-1.5"><Eye size={13} className="text-teal" aria-hidden="true" />{repo.watchers_count}</span>
                  {repo.open_issues_count > 0 && <span className="ml-auto">{repo.open_issues_count} issues</span>}
                </>}
              </div>
            </GlassCard>
          </Reveal3D>)}</div> : <GlassCard className="p-8 text-center text-muted">No repositories found.</GlassCard>}
      </Section>
    </main>
  );
}
