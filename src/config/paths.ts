export function assetPath(path: string) {
  return path.startsWith('/') ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}` : path;
}

export function publicUrl(path: string, siteUrl: string) {
  return new URL(assetPath(path), siteUrl).href;
}

export function pageUrl(path: string, siteUrl: string) {
  const addSlash = process.env.GITHUB_PAGES === 'true' && !path.endsWith('/');
  return publicUrl(addSlash ? `${path}/` : path, siteUrl);
}
