/**
 * [10-08-2025 23:35:18] Simple logger with leveled methods for SSR and browser.
 * Provides debug/info/warn/error with a scoped prefix for consistent output.
 * @module Logger
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const levelToMethod: Record<LogLevel, 'debug' | 'log' | 'warn' | 'error'> = {
  debug: 'debug',
  info: 'log',
  warn: 'warn',
  error: 'error',
};

export interface Logger {
  /** [10-08-2025 23:35:18] Log development diagnostics */
  debug: (...args: unknown[]) => void;
  /** [10-08-2025 23:35:18] Log general informational messages */
  info: (...args: unknown[]) => void;
  /** [10-08-2025 23:35:18] Log warnings that are non-fatal */
  warn: (...args: unknown[]) => void;
  /** [10-08-2025 23:35:18] Log errors that need attention */
  error: (...args: unknown[]) => void;
}

/**
 * [10-08-2025 23:35:18]
 * Creates a console-backed logger with the given scope and optional level filter.
 * @param {string} scope - Module or feature name to prefix logs with
 * @param {Set<LogLevel>} [enabledLevels] - Optional allowed levels (defaults to all)
 * @returns {Logger} Logger with debug/info/warn/error methods
 */
export function createLogger(scope: string, enabledLevels?: Set<LogLevel>): Logger {
  const levels = enabledLevels ?? new Set<LogLevel>(['debug', 'info', 'warn', 'error']);
  const call = (level: LogLevel, ...args: unknown[]) => {
    if (!levels.has(level)) return;
    const method = levelToMethod[level];
    console[method](`[${scope}]`, ...args);
  };
  return {
    debug: (...a) => call('debug', ...a),
    info: (...a) => call('info', ...a),
    warn: (...a) => call('warn', ...a),
    error: (...a) => call('error', ...a),
  };
}
