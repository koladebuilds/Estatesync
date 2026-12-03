import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',

    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
                display: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
                mono: ['"JetBrains Mono"', ...defaultTheme.fontFamily.mono],
            },
            colors: {
                canvas: 'rgb(var(--color-canvas) / <alpha-value>)',
                surface: {
                    DEFAULT: 'rgb(var(--color-surface) / <alpha-value>)',
                    muted: 'rgb(var(--color-surface-muted) / <alpha-value>)',
                },
                line: 'rgb(var(--color-line) / <alpha-value>)',
                ink: {
                    DEFAULT: 'rgb(var(--color-ink) / <alpha-value>)',
                    muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
                },
                brand: {
                    DEFAULT: 'rgb(var(--color-brand) / <alpha-value>)',
                    hover: 'rgb(var(--color-brand-hover) / <alpha-value>)',
                    ink: 'rgb(var(--color-brand-ink) / <alpha-value>)',
                },
                brass: 'rgb(var(--color-brass) / <alpha-value>)',
                signal: 'rgb(var(--color-signal) / <alpha-value>)',
                anchor: {
                    DEFAULT: 'rgb(var(--color-anchor) / <alpha-value>)',
                    ink: 'rgb(var(--color-anchor-ink) / <alpha-value>)',
                    muted: 'rgb(var(--color-anchor-muted) / <alpha-value>)',
                },
            },
        },
    },

    plugins: [forms],
};