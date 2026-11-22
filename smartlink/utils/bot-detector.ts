const BOT_PATTERNS = [
  /bot/i,
  /crawler/i,
  /spider/i,
  /crawling/i,
  /facebookexternalhit/i,
  /whatsapp/i,
  /telegrambot/i,
  /twitterbot/i,
  /slackbot/i,
  /discordbot/i,
  /googlebot/i,
  /bingbot/i,
  /yandex/i,
  /duckduckbot/i,
  /baidu/i,
  /applebot/i,
  /semrush/i,
  /ahrefs/i,
  /curl/i,
  /wget/i,
  /python-requests/i,
  /postman/i,
  /go-http-client/i,
  /node-fetch/i,
  /axios/i,
];

/**
 * Checks whether the incoming HTTP User-Agent header belongs to a search spider,
 * preview scraper, or automated bot.
 */
export function isBotUserAgent(userAgent?: string | null): boolean {
  if (!userAgent || userAgent.trim().length === 0) {
    return true; // Missing User-Agent is typically automated
  }

  for (const pattern of BOT_PATTERNS) {
    if (pattern.test(userAgent)) {
      return true;
    }
  }

  return false;
}
