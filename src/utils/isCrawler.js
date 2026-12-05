// Detects search engines, inspection tools, social unfurlers, AI crawlers, and headless automation
// so animated sections render immediately at full visibility without scrolling.

const CRAWLER_UA_REGEX =
  /Googlebot|Google-InspectionTool|GoogleOther|Storebot-Google|Bingbot|BingPreview|DuckDuckBot|Applebot|LinkedInBot|Twitterbot|facebookexternalhit|GPTBot|OAI-SearchBot|PerplexityBot|ClaudeBot|HeadlessChrome/i;

export function isCrawler() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  return (
    navigator.webdriver === true ||
    CRAWLER_UA_REGEX.test(navigator.userAgent || '')
  );
}

export function syncCrawlerClass() {
  if (typeof document === 'undefined') return false;
  const detected = isCrawler();
  if (detected) {
    document.documentElement.classList.add('is-crawler');
  } else {
    document.documentElement.classList.remove('is-crawler');
  }
  return detected;
}
