/**
 * Centralized Error Tracking Utility for TradeNavigator
 * Automatically forwards frontend runtime errors to the backend Supabase app_logs table.
 */

export interface ErrorLogContext {
  component_name?: string;
  user_id?: string;
  url?: string;
  log_level?: 'INFO' | 'WARN' | 'ERROR' | 'FATAL';
  [key: string]: any;
}

export async function logErrorToSupabase(
  error: Error | string | unknown,
  context: ErrorLogContext = {}
): Promise<void> {
  try {
    const message = error instanceof Error ? error.message : String(error);
    const stack_trace = error instanceof Error ? error.stack || '' : '';
    const component_name = context.component_name || 'FrontendApp';
    const log_level = context.log_level || 'ERROR';
    const url = context.url || window.location.pathname;

    // Filter out common benign browser/iframe noise
    const lowerMsg = message.toLowerCase();
    if (
      lowerMsg.includes('resizeobserver') ||
      lowerMsg.includes('notification') ||
      lowerMsg.includes('permission') ||
      lowerMsg.includes('script error') ||
      lowerMsg.includes('canceled')
    ) {
      return;
    }

    console.error(`[TradeNavigator Centralized Logger - ${log_level}]`, message, error);

    // Send payload to backend /api/logs
    const payload = {
      log_level,
      message,
      stack_trace,
      component_name,
      url,
      user_id: context.user_id || 'anonymous'
    };

    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      navigator.sendBeacon('/api/logs', blob);
    } else {
      await fetch('/api/logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    }
  } catch (err) {
    console.warn('[ErrorLogger] Failed to dispatch log payload to backend:', err);
  }
}

/**
 * Initializes global uncaught error listeners for browser environment.
 */
export function initGlobalErrorTracking(): void {
  if (typeof window === 'undefined') return;

  window.addEventListener('error', (event) => {
    const msg = String(event.message || event.error || '');
    if (msg.includes('ResizeObserver') || msg.includes('Script error')) return;

    logErrorToSupabase(event.error || event.message, {
      component_name: 'WindowGlobalError',
      url: window.location.href,
      log_level: 'ERROR'
    });
  });

  window.addEventListener('unhandledrejection', (event) => {
    const reasonStr = String(event.reason?.message || event.reason || '');
    if (
      reasonStr.includes('Notification') ||
      reasonStr.includes('Permission') ||
      reasonStr.includes('ResizeObserver') ||
      reasonStr.includes('Failed to fetch')
    ) {
      return;
    }

    logErrorToSupabase(event.reason || 'Unhandled Promise Rejection', {
      component_name: 'UnhandledPromiseRejection',
      url: window.location.href,
      log_level: 'ERROR'
    });
  });
}

