export function toggleTheme() {
    const root = document.documentElement;

    // Pause hover/focus transitions so every element flips on the exact same frame
    root.classList.add('theme-switching');

    const isDark = root.classList.toggle('dark');
    localStorage.setItem('estatesync-theme', isDark ? 'dark' : 'light');

    // Force a synchronous style flush before re-enabling transitions after paint
    void root.offsetHeight;
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            root.classList.remove('theme-switching');
        });
    });

    return isDark;
}