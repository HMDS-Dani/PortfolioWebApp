export function isYouTubeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');
    return host === 'youtube.com' || host === 'youtu.be' || host === 'm.youtube.com';
  } catch {
    return false;
  }
}

export function getYouTubeEmbedUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!isYouTubeUrl(trimmed)) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be') {
      const id = parsed.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    const watchId = parsed.searchParams.get('v');
    if (watchId) return `https://www.youtube.com/embed/${watchId}`;

    const shortsMatch = parsed.pathname.match(/^\/shorts\/([^/]+)/);
    if (shortsMatch?.[1]) return `https://www.youtube.com/embed/${shortsMatch[1]}`;

    const embedMatch = parsed.pathname.match(/^\/embed\/([^/]+)/);
    if (embedMatch?.[1]) return `https://www.youtube.com/embed/${embedMatch[1]}`;
  } catch {
    return null;
  }

  return null;
}

export function isDirectVideoUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:video')) return true;
  return /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(trimmed);
}

export function canPlayAsHtmlVideo(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:video')) return true;
  if (isYouTubeUrl(trimmed)) return false;
  return trimmed.startsWith('http://') || trimmed.startsWith('https://');
}
