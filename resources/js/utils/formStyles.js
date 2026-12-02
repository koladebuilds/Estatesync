// resources/js/utils/formStyles.js

export function getInputClasses(hasError = false, extraClasses = '') {
    const baseClasses = "block w-full rounded-xl border-0 py-3 px-4 text-gray-900 shadow-sm ring-1 ring-inset focus:ring-2 focus:ring-inset sm:text-sm sm:leading-6 transition-shadow disabled:bg-gray-50 disabled:text-gray-500 disabled:ring-gray-200 disabled:cursor-not-allowed";
    
    const stateClasses = hasError 
        ? "ring-rose-500 focus:ring-rose-500" // Error State
        : "ring-gray-300 focus:ring-gray-900 placeholder:text-gray-400"; // Normal State

    return `${baseClasses} ${stateClasses} ${extraClasses}`.trim();
}