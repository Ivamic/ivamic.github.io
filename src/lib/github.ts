// Latest release versions, fetched once at build time (never from the visitor's browser).
// If GitHub is unreachable, the build still succeeds with the fallback version.

import type { Project } from '../data/projects';

const cache = new Map<string, Promise<string>>();

/** Build-time environment (Node), without pulling in @types/node for one variable. */
const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};

async function fetchLatestTag(project: Project): Promise<string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'ivamic-site-build',
  };
  const token = env['GITHUB_TOKEN'];
  if (token) headers['Authorization'] = `Bearer ${token}`;

  try {
    const res = await fetch(
      `https://api.github.com/repos/${project.owner}/${project.repo}/releases/latest`,
      { headers, signal: AbortSignal.timeout(10_000) },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { tag_name?: unknown };
    if (typeof data.tag_name !== 'string' || data.tag_name === '') throw new Error('no tag_name');
    return data.tag_name;
  } catch (err) {
    console.warn(
      `[github] ${project.repo}: using fallback ${project.fallbackVersion} (${String(err)})`,
    );
    return project.fallbackVersion;
  }
}

export function latestVersion(project: Project): Promise<string> {
  let p = cache.get(project.repo);
  if (!p) {
    p = fetchLatestTag(project);
    cache.set(project.repo, p);
  }
  return p;
}
