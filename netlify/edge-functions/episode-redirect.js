// Allow one hour after this month's credit expiry before serving the episodes locally.
const resumeAt = Date.parse("2027-01-01T09:00:00+08:00");

export default function episodeRedirect(request) {
  if (request.method !== "GET" && request.method !== "HEAD") return;
  if (Date.now() >= resumeAt) return;

  const { pathname, search } = new URL(request.url);
  const directory = pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
  return new Response(null, {
    status: 302,
    headers: {
      Location: `https://crazy-mt.github.io/tongfu-inn-3d${directory}${search}`,
      "Cache-Control": "no-store",
    },
  });
}

export const config = {
  path: [
    "/", "/index.html",
    "/episode-2", "/episode-2/", "/episode-2/index.html",
    "/episode-3", "/episode-3/", "/episode-3/index.html",
  ],
};
