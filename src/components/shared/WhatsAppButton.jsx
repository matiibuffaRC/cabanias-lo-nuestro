import { useState, useRef, useEffect, useCallback } from "react";
import WhatsAppIcon from "../../assets/icons/whatsappIcon.svg";
import crossIcon from "../../assets/icons/crossIcon.svg";
import { getWhatsAppUrl } from "../../config/contact";

const WHATSAPP_OPTIONS = [
    {
        href: getWhatsAppUrl("Hola, quisiera consultar los precios de las cabañas y dormis"),
        title: "Consultar precios",
        subtitle: "Tarifas y promociones",
        variant: "accent",
        delay: "0.12s",
    },
    {
        href: getWhatsAppUrl("Hola, quisiera consultar la disponibilidad"),
        title: "Consultar disponibilidad",
        subtitle: "Fechas libres para tu estadía",
        variant: "primary",
        delay: "0.22s",
    },
    {
        href: getWhatsAppUrl("Hola, quisiera hacer una consulta sobre Lo Nuestro"),
        title: "Otra consulta",
        subtitle: "Escribinos lo que necesites",
        variant: "neutral",
        delay: "0.32s",
    },
];

const BUBBLE_STORAGE_KEY = "wa-bubble-dismissed";
// Tiempo (ms) que espera la burbuja antes de aparecer tras entrar a la página.
const BUBBLE_DELAY_MS = 4000;

// sessionStorage puede fallar (modo privado, datos bloqueados): siempre con try/catch.
const readDismissed = () => {
    try {
        return sessionStorage.getItem(BUBBLE_STORAGE_KEY) === "1";
    } catch {
        return false;
    }
};

function WhatsAppFloatingButton({
    bubbleLine1 = "¿Consultas y reservas?",
    bubbleLine2 = "¡Hablemos!",
    bubbleDelayMs = BUBBLE_DELAY_MS,
}) {
    const [openMenuWhatsapp, setOpenMenuWhatsapp] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [bubbleDismissed, setBubbleDismissed] = useState(readDismissed);
    const [bubbleReady, setBubbleReady] = useState(false);

    const menuRef = useRef(null);
    const buttonRef = useRef(null);

    const handleClickWhatsapp = useCallback(() => {
        setHasInteracted(true);
        setOpenMenuWhatsapp((prev) => !prev);
    }, []);

    const closeMenu = useCallback(() => setOpenMenuWhatsapp(false), []);

    const dismissBubble = useCallback(() => {
        setBubbleDismissed(true);
        try {
            sessionStorage.setItem(BUBBLE_STORAGE_KEY, "1");
        } catch {
            /* sin persistencia: se oculta solo en esta página */
        }
    }, []);

    // La burbuja aparece unos segundos después de entrar (si no fue descartada).
    useEffect(() => {
        if (bubbleDismissed) return;
        const timer = setTimeout(() => setBubbleReady(true), bubbleDelayMs);
        return () => clearTimeout(timer);
    }, [bubbleDismissed, bubbleDelayMs]);

    useEffect(() => {
        if (!openMenuWhatsapp) return;

        const handlePointerDown = (event) => {
            if (
                menuRef.current?.contains(event.target) ||
                buttonRef.current?.contains(event.target)
            ) {
                return;
            }
            closeMenu();
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeMenu();
                buttonRef.current?.focus();
            }
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        // Al abrir, el foco pasa a la primera opción (esperamos a que el menú deje de estar inert)
        const focusTimer = setTimeout(() => menuRef.current?.querySelector("a")?.focus(), 50);
        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
            clearTimeout(focusTimer);
        };
    }, [openMenuWhatsapp, closeMenu]);

    const menuTransitionClass = !hasInteracted
        ? "hidden"
        : openMenuWhatsapp
        ? "fade-top-menu pointer-events-auto"
        : "fadeOutDown pointer-events-none";

    const bubbleTransitionClass = !hasInteracted
        ? "fade-top-menu"
        : openMenuWhatsapp
        ? "fadeOutDown"
        : "fade-top-menu";

    return (
        <div className="fixed bottom-4 right-5.5 flex flex-row gap-3 z-50 items-end">
            {/* Burbuja de invitación (se puede cerrar) */}
            {bubbleReady && !bubbleDismissed && (
                <div
                    className={`chat-bubble group relative bg-white border border-primary/10 shadow-lg pl-4 pr-3 py-2.5 rounded-2xl rounded-br-sm mb-1 ${bubbleTransitionClass}`}
                >
                    <div className="pr-1">
                        <p className="text-xs text-muted leading-tight">{bubbleLine1}</p>
                        <p className="text-sm font-bold text-primary leading-tight mt-0.5">
                            {bubbleLine2}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={dismissBubble}
                        aria-label="Cerrar mensaje"
                        className="absolute -top-2.5 -left-2.5 h-6 w-6 rounded-full bg-white border border-primary/20 shadow-sm flex items-center justify-center text-primary/70 hover:text-white hover:bg-primary transition-colors cursor-pointer"
                    >
                        <svg aria-hidden="true" className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </div>
            )}

            {/* Botón flotante */}
            <button
                type="button"
                ref={buttonRef}
                onClick={handleClickWhatsapp}
                aria-expanded={openMenuWhatsapp}
                aria-label={openMenuWhatsapp ? "Cerrar opciones de WhatsApp" : "Abrir opciones de WhatsApp"}
                className={`whatsapp-btn ${!hasInteracted ? "whatsapp-pulse" : ""} bg-[#2DB742] h-14 w-14 z-70 flex items-center justify-center rounded-full relative cursor-pointer ring-4 ring-white/70`}
            >
                <img src={WhatsAppIcon} alt="" className={`w-8 h-8 invert transition-all duration-300 absolute ${openMenuWhatsapp ? "rotate-180 opacity-0" : "rotate-0 opacity-100"}`} />
                <img src={crossIcon} alt="" className={`w-8 h-8 invert transition-all duration-300 absolute ${openMenuWhatsapp ? "rotate-0 opacity-100" : "-rotate-180 opacity-0"}`} />
            </button>

            {/* Menú de opciones */}
            <div
                ref={menuRef}
                aria-hidden={!openMenuWhatsapp}
                inert={!openMenuWhatsapp}
                className={`wa-menu bg-white z-60 right-7.5 w-[85%] md:w-90 fixed bottom-20 overflow-hidden rounded-2xl shadow-2xl ${menuTransitionClass}`}
            >
                <div className="wa-menu-header p-4 flex flex-row items-center gap-3">
                    <div className="wa-avatar h-11 w-11 rounded-full flex items-center justify-center shrink-0">
                        <img src={WhatsAppIcon} alt="" className="w-6 h-6 invert" />
                    </div>
                    <div className="flex flex-col text-white flex-1 min-w-0">
                        <p className="font-bold text-lg leading-tight">¡Hablemos!</p>
                        <p className="text-xs text-white/80 leading-tight">
                            Elegí un tema y te llega el mensaje listo
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeMenu}
                        aria-label="Cerrar menú"
                        className="relative z-10 pointer-events-auto h-9 w-9 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                    >
                        <svg aria-hidden="true" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </div>

                <div className="py-2">
                    {WHATSAPP_OPTIONS.map((opt) => (
                        <a
                            key={opt.title}
                            href={opt.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={openMenuWhatsapp ? 0 : -1}
                            className={`wa-option wa-option--${opt.variant} flex flex-row items-center gap-3 px-5 py-3.5 cursor-pointer ${openMenuWhatsapp ? "fade-down" : ""}`}
                            style={{ animationDelay: opt.delay }}
                        >
                            <div className="flex flex-col flex-1 min-w-0">
                                <p className="text-base font-bold text-primary-dark leading-tight truncate">
                                    {opt.title}
                                </p>
                                <p className="text-xs text-muted leading-tight truncate">
                                    {opt.subtitle}
                                </p>
                            </div>
                            <span className="sr-only">(se abre en WhatsApp)</span>

                            <svg aria-hidden="true" className="wa-chevron w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default WhatsAppFloatingButton;