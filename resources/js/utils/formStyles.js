// resources/js/utils/formStyles.js

export function getInputClasses(hasError = false, extraClasses = '') {
    const baseClasses =
        'block w-full rounded-xl border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted shadow-sm transition focus:outline-none focus:ring-2 disabled:bg-surface-muted disabled:text-ink-muted disabled:cursor-not-allowed [color-scheme:light] dark:[color-scheme:dark]';

    const stateClasses = hasError
        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-line focus:border-ink focus:ring-ink/15';

    return `${baseClasses} ${stateClasses} ${extraClasses}`.trim();
}
