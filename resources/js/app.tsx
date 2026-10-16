import { createInertiaApp } from '@inertiajs/react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import MainLayout from './layouts/MainLayout';
import { ThemeProvider } from './context/ThemeContext';

createInertiaApp({
    title: (title) => (title ? `${title} - Case Craft` : 'Case Craft'),

    resolve: async (name) => {
        const pages = import.meta.glob('./pages/**/*.tsx');

        const page: any = await resolvePageComponent(
            `./pages/${name}.tsx`,
            pages
        );

        page.default.layout ??= (page: React.ReactNode) => (
            <MainLayout>{page}</MainLayout>
        );

        return page;
    },

    setup({ el, App, props }) {
        if (!el) return; // <-- Prevents the SSR crash

        const children = (
            <ThemeProvider>
                <App {...props} />
            </ThemeProvider>
        );

        if (import.meta.env.SSR) {
            hydrateRoot(el, children);
        } else {
            createRoot(el).render(children);
        }
    },
});