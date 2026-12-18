import { useEffect, useRef, useState } from "react";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion";

/**
 * Carrusel liviano de fotos con fundido cruzado (reemplaza a Ignite UI).
 * - Avanza solo cada `interval` ms, salvo con "reducir movimiento" activado
 *   o mientras la pestaña está oculta.
 * - Los puntos permiten elegir una foto (y quedan accesibles por teclado).
 */
function ImageCarousel({
    images,
    alt = "Foto",
    interval = 5500,
    className = "h-150 md:h-90 lg:h-155",
    showIndicators = true,
    indicatorsClassName = "bottom-14",
}) {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    // Pausa elegida por el usuario (botón). Con "reducir movimiento" arranca pausado.
    const reducedMotion = usePrefersReducedMotion();
    const [userStopped, setUserStopped] = useState(null);
    const stopped = userStopped ?? reducedMotion;
    const count = images.length;
    const touchStart = useRef(null);

    const go = (step) => setActive((i) => (i + step + count) % count);

    // Swipe en celulares: un desplazamiento horizontal de más de 45 px cambia de foto
    const onTouchStart = (e) => {
        const t = e.touches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
    };
    const onTouchEnd = (e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || count <= 1) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - start.x;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - start.y)) go(dx < 0 ? 1 : -1);
    };

    useEffect(() => {
        if (count <= 1 || paused || stopped) return;
        const id = setInterval(() => {
            if (!document.hidden) setActive((i) => (i + 1) % count);
        }, interval);
        return () => clearInterval(id);
    }, [count, interval, paused, stopped, active]);

    return (
        <div
            className={`group/carousel relative w-full overflow-hidden bg-primary-dark ${className}`}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            role="group"
            aria-roledescription="carrusel"
            aria-label={alt}
        >
            {images.map((src, index) => (
                <div
                    key={src}
                    className="carousel-slide absolute inset-0"
                    data-active={index === active}
                    aria-hidden={index !== active}
                >
                    <img
                        src={src}
                        alt={`${alt} (${index + 1} de ${count})`}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        fetchPriority={index === 0 ? "high" : "auto"}
                        className="h-full w-full object-cover object-center"
                    />
                </div>
            ))}

            {/* Degradé suave arriba para que el header transparente se lea sobre cualquier foto */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-1 h-32 bg-linear-to-b from-black/35 to-transparent" />

            {/* Flechas: aparecen al pasar el mouse (en celular se cambia deslizando) */}
            {count > 1 &&
                [-1, 1].map((step) => (
                    <button
                        key={step}
                        type="button"
                        onClick={() => go(step)}
                        aria-label={step < 0 ? "Foto anterior" : "Foto siguiente"}
                        className={`focus-light absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/25 text-white opacity-0 backdrop-blur-sm transition-[opacity,background-color] duration-300 hover:bg-black/45 focus-visible:opacity-100 group-hover/carousel:opacity-100 sm:flex ${
                            step < 0 ? "left-4 md:left-6" : "right-4 md:right-6"
                        }`}
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                            <path d={step < 0 ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
                        </svg>
                    </button>
                ))}

            {showIndicators && count > 1 && (
                <div
                    className={`absolute inset-x-0 z-10 flex items-center justify-center gap-1.5 ${indicatorsClassName}`}
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                >
                    <button
                        type="button"
                        onClick={() => setUserStopped(!stopped)}
                        aria-label={stopped ? "Reanudar el pase de fotos" : "Pausar el pase de fotos"}
                        className="focus-light mr-1 flex size-6 cursor-pointer items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-sm transition-colors hover:bg-black/40"
                    >
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-3">
                            {stopped ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
                        </svg>
                    </button>
                    {images.map((src, index) => (
                        <button
                            key={src}
                            type="button"
                            onClick={() => setActive(index)}
                            aria-label={`Ver foto ${index + 1} de ${count}`}
                            aria-current={index === active ? "true" : undefined}
                            className="focus-light flex h-6 min-w-6 items-center justify-center px-1 cursor-pointer"
                        >
                            <span
                                className={`block h-1.5 rounded-full shadow-sm transition-all duration-500 ${
                                    index === active ? "w-7 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80"
                                }`}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ImageCarousel;
