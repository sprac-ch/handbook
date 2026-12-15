import { useEffect } from 'react';
import { getSiteMeta } from '@/content/source';
import type { Page } from '@/router/pages';
import { getPageMeta, ROBOTS_INDEX } from './meta';

function upsert<T extends HTMLElement>(selector: string, create: () => T): T {
    const existing = document.head.querySelector<T>(selector);
    if (existing) return existing;
    const element = create();
    document.head.append(element);
    return element;
}

function setDescription(content: string) {
    upsert('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' })).content = content;
}

function setCanonical(href: string | null) {
    const link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (href === null) return link?.remove();
    upsert('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).href = href;
}

/** The 404 page is never indexed; every other page keeps the robots meta written at build time. */
function setNoIndex(noIndex: boolean) {
    upsert('meta[name="robots"]', () => Object.assign(document.createElement('meta'), { name: 'robots' })).content = noIndex ? 'noindex' : ROBOTS_INDEX;
}

/**
 * Keeps the tab title (always the site name), description and canonical in sync during client-side navigation.
 * The full head (Open Graph, JSON-LD) is written into each page's HTML at build time.
 */
export function usePageMeta(page: Page | 'notFound') {
    useEffect(() => {
        const site = getSiteMeta();

        if (page === 'notFound') {
            document.title = site.siteName;
            setCanonical(null);
            setNoIndex(true);
            return;
        }

        const meta = getPageMeta(site, page);
        document.title = site.siteName;
        setDescription(meta.description);
        setCanonical(meta.url);
        setNoIndex(false);
    }, [page]);
}
