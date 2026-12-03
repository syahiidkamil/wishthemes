/**
 * Exit codes are part of the CLI's contract: agents and scripts branch on them.
 */
export const EXIT = {
  OK: 0,
  ERROR: 1, // network, filesystem, refused overwrite, bad registry data
  USAGE: 2, // bad flags or arguments
  NOT_FOUND: 3, // no published or planned item with that slug or id
  PLANNED: 4, // the item exists in the backlog but is not published yet
};

/**
 * An expected failure with a message for the user and a one-line fix hint.
 * Anything that is not a CliError is treated as a bug by main().
 */
export class CliError extends Error {
  /**
   * @param {string} message
   * @param {{ hint?: string, exitCode?: number, retryable?: boolean }} [opts]
   *   retryable marks network-level failures where a stale cache may stand in.
   */
  constructor(message, { hint, exitCode = EXIT.ERROR, retryable = false } = {}) {
    super(message);
    this.name = "CliError";
    this.hint = hint;
    this.exitCode = exitCode;
    this.retryable = retryable;
  }
}

/** Shorthand for argument and flag mistakes. */
export function usageError(message, hint = "Run `wish-themes --help` for usage.") {
  return new CliError(message, { hint, exitCode: EXIT.USAGE });
}
