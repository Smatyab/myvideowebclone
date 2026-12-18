export function deferTask(callback: () => void, timeout: number = 5000): void {
    if (window.requestIdleCallback) {
        window.requestIdleCallback(
            () => {
                callback();
            },
            { timeout }
        );
    } else {
        setTimeout(() => {
            requestAnimationFrame(callback);
        }, 100);
    }
}

export function optimizeFontLoading(): void {
    deferTask(() => {
        const fontLinks = document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis.com"]');
        fontLinks.forEach((link) => {
            if (link instanceof HTMLLinkElement && link.media === 'print') {
                link.media = 'all';
            }
        });
    });
}

export function preloadCriticalResources(): void {
    const criticalResources = [
        { href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap', as: 'style' }
    ];

    const fragment = document.createDocumentFragment();

    criticalResources.forEach(resource => {
        if (document.querySelector(`link[href="${resource.href}"][rel="preload"]`)) return;

        const link = document.createElement('link') as HTMLLinkElement;
        link.rel = 'preload';
        link.href = resource.href;
        link.as = resource.as;

        if (resource.as === 'style') {
            link.onload = function () {
                (this as HTMLLinkElement).onload = null;
                (this as HTMLLinkElement).rel = 'stylesheet';
            };
        }
        fragment.appendChild(link);
    });

    if (fragment.childNodes.length > 0) {
        document.head.appendChild(fragment);
    }
}

export function measurePerformance(): void {
    if ('performance' in window && 'measure' in window.performance) {
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.entryType === 'measure' && entry.name.includes('tbt')) {
                }
            }
        });

        try {
            observer.observe({ entryTypes: ['measure', 'navigation'] });
        } catch (e) {
        }
    }
}

export function optimizeImages(): void {
    deferTask(() => {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target as HTMLImageElement;
                    img.src = img.dataset.src!;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    });
}

export function batchDOMUpdates(updates: (() => void)[]): void {
    const measurements = updates.map(() => ({}));
    requestAnimationFrame(() => {
        updates.forEach((update, index) => {
            requestAnimationFrame(() => {
                update();
            });
        });
    });
}

export function initPerformanceOptimizations(): void {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            measurePerformance();
            preloadCriticalResources();
        });
    } else {
        measurePerformance();
        preloadCriticalResources();
    }

    deferTask(() => {
        optimizeFontLoading();
        optimizeImages();
    });
}
