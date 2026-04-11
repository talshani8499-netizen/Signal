export function track(event: string, props?: Record<string, unknown>): void {
  // Placeholder — will be replaced with real analytics (PostHog, Segment, etc.)
  if (import.meta.env.DEV) {
    console.log(`[Analytics] ${event}`, props ?? '');
  }
}
