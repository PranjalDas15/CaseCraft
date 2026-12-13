import { router } from '@inertiajs/react';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface Props {
    links: PaginationLink[];
}

function Pagination({ links }: Props) {
    const pageLinks = links.filter(
        (link) => /^\d+$/.test(link.label)
    );

    const currentPage = pageLinks.find((link) => link.active);
    const current = Number(currentPage?.label ?? 1);
    const last = Number(pageLinks[pageLinks.length - 1]?.label ?? 1);

    const visiblePages = new Set([
        1,
        last,
        current - 1,
        current,
        current + 1,
    ]);

    const pages = pageLinks.filter((link) =>
        visiblePages.has(Number(link.label))
    );

    const prev = links.find((link) =>
        link.label.toLowerCase().includes('previous')
    );

    const next = links.find((link) =>
        link.label.toLowerCase().includes('next')
    );

    const handleNavigation = (url: string | null) => {
        if (url) {
            router.visit(url, {
                preserveState: true,
                preserveScroll: true,
            });
        }
    };

    const renderButton = (link: PaginationLink, isPage: boolean = false) => (
        <button
            key={link.label}
            type="button"
            disabled={!link.url}
            onClick={() => handleNavigation(link.url)}
            className={`px-3 py-2 rounded-lg text-sm border border-border
            ${isPage
                    ? link.active
                        ? 'font-bold text-white bg-normal border-normal'
                        : 'bg-transparent hover:bg-normal/10'
                    : 'bg-normal text-white hover:bg-normal-clicked'
                }
            ${!link.url
                    ? 'opacity-40 cursor-not-allowed'
                    : 'cursor-pointer'
                }`}
            dangerouslySetInnerHTML={{
                __html: link.label,
            }}
        />
    );

    return (
        <div className="flex items-center justify-end w-full gap-1 py-2">
            {prev && renderButton(prev)}

            {pages.map((link, index) => {
                const page = Number(link.label);
                const previousPage = index > 0
                    ? Number(pages[index - 1].label)
                    : null;

                return (
                    <span key={page} className="contents">
                        {previousPage !== null &&
                            page - previousPage > 1 && (
                                <span className="px-2">...</span>
                            )}

                        {renderButton(link, true)}
                    </span>
                );
            })}

            {next && renderButton(next)}
        </div>
    );
}

export default Pagination;