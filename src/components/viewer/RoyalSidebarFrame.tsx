import React, { useLayoutEffect, useRef, useState } from 'react';

interface RoyalSidebarFrameProps {
    children: React.ReactNode;
    className?: string;
}

function buildPennantPath(w: number, h: number, inset: number, chevron = 24): string {
    const r = Math.max(2, 16 - inset);
    const halfW = Math.max(1, w / 2);
    const slope = chevron / halfW;
    const dy = (inset * Math.hypot(halfW, chevron)) / halfW;
    const bottomSideY = h - chevron + inset * slope - dy;
    const bottomTipY = h - dy;

    return [
        `M ${inset},${inset + r}`,
        `A ${r},${r} 0 0 1 ${inset + r},${inset}`,
        `L ${w - inset - r},${inset}`,
        `A ${r},${r} 0 0 1 ${w - inset},${inset + r}`,
        `L ${w - inset},${bottomSideY}`,
        `L ${halfW},${bottomTipY}`,
        `L ${inset},${bottomSideY}`,
        'Z',
    ].join(' ');
}

/**
 * Unified Royal Codex 5-sided pennant sidebar frame.
 * Measures actual pixel dimensions via ResizeObserver so top rounded corners,
 * side insets, and the 24px bottom chevron stay pixel-consistent at any height.
 */
export const RoyalSidebarFrame: React.FC<RoyalSidebarFrameProps> = ({ children, className = '' }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState<{ w: number; h: number }>({ w: 320, h: 520 });

    useLayoutEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const update = () => {
            const w = el.offsetWidth;
            const h = el.offsetHeight;
            if (w > 0 && h > 0) {
                setSize(prev => (prev.w === w && prev.h === h ? prev : { w, h }));
            }
        };

        update();

        if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(update);
            ro.observe(el);
            return () => ro.disconnect();
        }
    }, []);

    const outerPath = buildPennantPath(size.w, size.h, 6, 24);
    const innerPath = buildPennantPath(size.w, size.h, 11, 24);

    return (
        <div
            ref={containerRef}
            className={`bg-gradient-to-b from-[#4a0d1b] via-[#300611] to-[#1b0207] rounded-t-2xl shadow-2xl px-7 pt-8 pb-14 text-[#fff8e7] font-sans relative overflow-hidden ${className}`}
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 24px), 50% 100%, 0 calc(100% - 24px))' }}
        >
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox={`0 0 ${size.w} ${size.h}`}
                preserveAspectRatio="none"
                shapeRendering="geometricPrecision"
            >
                <path
                    d={outerPath}
                    fill="none"
                    stroke="#c8a96e"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                />
                <path
                    d={innerPath}
                    fill="none"
                    stroke="#c8a96e"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
            {children}
        </div>
    );
};
