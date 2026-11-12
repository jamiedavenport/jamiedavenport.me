type StarCache = Map<string, Promise<number | undefined>>;

// Kept on globalThis so the cache survives HMR module reloads in development.
const store = globalThis as typeof globalThis & { githubStarsCache?: StarCache };
const cache: StarCache = (store.githubStarsCache ??= new Map());

async function fetchStars(repo: string): Promise<number | undefined> {
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "jamiedavenport.me",
      },
    });

    if (!response.ok) {
      console.warn(`Could not fetch stars for ${repo}: ${response.status} ${response.statusText}`);
      return undefined;
    }

    const data: unknown = await response.json();

    if (
      typeof data === "object" &&
      data !== null &&
      "stargazers_count" in data &&
      typeof data.stargazers_count === "number"
    ) {
      return data.stargazers_count;
    }

    console.warn(`Could not fetch stars for ${repo}: unexpected response`);
    return undefined;
  } catch (error) {
    console.warn(`Could not fetch stars for ${repo}:`, error);
    return undefined;
  }
}

/** Returns the star count for a public GitHub repository URL, or undefined if unavailable. */
export function getStars(repoUrl: string): Promise<number | undefined> {
  const repo = /^https:\/\/github\.com\/([^/]+\/[^/]+?)(?:\.git)?\/?$/.exec(repoUrl)?.[1];

  if (!repo) {
    return Promise.resolve(undefined);
  }

  let stars = cache.get(repo);

  if (!stars) {
    stars = fetchStars(repo);
    cache.set(repo, stars);
  }

  return stars;
}
