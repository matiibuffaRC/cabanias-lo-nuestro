import { Link } from "react-router-dom";

import WhatsAppIcon from "../../assets/icons/whatsappIcon.svg";
import FacebookIcon from "../../assets/icons/facebookIcon.svg";
import logo from "../../assets/images/Lo-Nuestro-logo.png?w=112&format=webp";
import MaskIcon from "../shared/MaskIcon";
import useInView from "../../hooks/useInView";
import { FACEBOOK_URL, WHATSAPP_NUMBER, getWhatsAppUrl } from "../../config/contact";

// Datos fuera del componente: son estáticos, no dependen de props ni estado.
const FOOTER_COLUMNS = [
    {
        title: "Alojamientos",
        links: [
            { label: "Complejo", to: "/alojamiento/complejo" },
            { label: "Cabañas", to: "/alojamiento/cabins" },
            { label: "Dormis", to: "/alojamiento/dormis" },
        ],
    },
    {
        title: "Lo Nuestro",
        links: [
            { label: "Inicio", to: "/" },
            { label: "Cómo llegar", to: "/comoLlegar" },
            { label: "Contacto", to: "/contact" },
        ],
    },
];

const SOCIALS = [
    { icon: WhatsAppIcon, title: "WhatsApp", href: getWhatsAppUrl() },
    { icon: FacebookIcon, title: "Facebook", href: FACEBOOK_URL },
];

const ADDRESSES = [
    {
        label: "Cabañas",
        street: "Cruz del Eje 2080",
        href: "https://www.google.com/maps/search/?api=1&query=Cruz+del+Eje+2080+Mina+Clavero+Cordoba",
    },
    {
        label: "Dormis",
        street: "Tanti 2085",
        href: "https://www.google.com/maps/search/?api=1&query=Tanti+2085+Mina+Clavero+Cordoba",
    },
];

// "5493564507240" → "+54 9 3564 50-7240"
const formatPhone = (n) => `+${n.slice(0, 2)} ${n.slice(2, 3)} ${n.slice(3, 7)} ${n.slice(7, 9)}-${n.slice(9)}`;

const HEADING = "titles mb-4 text-lg font-bold text-white";
const LINK = "text-base text-surface/80 decoration-surface/50 underline-offset-4 transition-colors hover:text-white hover:underline";

function FooterComponent() {
    const [ref, isVisible] = useInView({ threshold: 0.15, rootMargin: "0px" });
    const reveal = (delay) => ({
        className: `transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
        }`,
        style: { transitionDelay: isVisible ? `${delay}ms` : "0ms" },
    });

    return (
        <footer className="cv-auto focus-light relative isolate overflow-hidden bg-linear-to-b from-primary to-[#2f4c34] text-surface" ref={ref}>
            <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-white/5" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 -z-10 size-96 rounded-full bg-primary-soft/15" />

            {/* Llamado a reservar */}
            <div className="mx-auto max-w-6xl px-6 pt-12">
                <div
                    {...reveal(0)}
                    className={`${reveal(0).className} flex flex-col items-center justify-between gap-5 rounded-3xl border border-white/15 bg-white/8 px-6 py-7 text-center backdrop-blur-sm md:flex-row md:px-10 md:text-left`}
                >
                    <div>
                        <p className="titles text-2xl font-bold text-white md:text-3xl">¿Planeando tu escapada?</p>
                        <p className="mt-1 text-base text-surface/80">Consultá disponibilidad y precios sin compromiso.</p>
                    </div>
                    <a
                        href={getWhatsAppUrl("Hola, quisiera consultar disponibilidad en Lo Nuestro")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-6 py-3 font-bold text-primary shadow-lg transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                    >
                        <MaskIcon src={WhatsAppIcon} className="size-5 text-[#1F8F3A]" />
                        Escribinos por WhatsApp
                        <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </a>
                </div>
            </div>

            <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
                {/* Marca */}
                <div {...reveal(80)} className={`${reveal(80).className} flex flex-col items-center sm:items-start`}>
                    <Link to="/" aria-label="Lo Nuestro, ir al inicio" className="flex items-center gap-3">
                        <img src={logo} alt="" width="48" height="48" loading="lazy" className="size-12 rounded-md shadow-md" />
                        <span className="titles text-3xl font-bold leading-none text-white">Lo Nuestro</span>
                    </Link>
                    <p className="mt-4 max-w-xs text-base leading-relaxed text-surface/80">
                        Cabañas y dormis con pileta a la entrada de Mina Clavero, en el Valle de Traslasierra, Córdoba.
                    </p>
                    <div className="mt-5 flex gap-3">
                        {SOCIALS.map((social) => (
                            <a
                                key={social.title}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${social.title} (se abre en una pestaña nueva)`}
                                title={social.title}
                                className="flex size-11 items-center justify-center rounded-full border border-surface/20 bg-surface/10 text-white transition-[translate,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:bg-surface/25 hover:shadow-lg"
                            >
                                <MaskIcon src={social.icon} className="size-5" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Enlaces */}
                {FOOTER_COLUMNS.map((column, index) => (
                    <nav
                        key={column.title}
                        aria-label={column.title}
                        {...reveal(160 + index * 80)}
                    >
                        <h2 className={HEADING}>{column.title}</h2>
                        <ul className="flex flex-col gap-2.5">
                            {column.links.map((link) => (
                                <li key={link.label}>
                                    <Link to={link.to} className={LINK}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}

                {/* Contacto directo */}
                <div {...reveal(320)}>
                    <h2 className={HEADING}>Contacto</h2>
                    <ul className="flex flex-col gap-3">
                        <li>
                            <span className="block text-xs uppercase tracking-[0.12em] text-surface/60">WhatsApp</span>
                            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={LINK}>
                                {formatPhone(WHATSAPP_NUMBER)}
                                <span className="sr-only"> (se abre en una pestaña nueva)</span>
                            </a>
                        </li>
                        {ADDRESSES.map((address) => (
                            <li key={address.label}>
                                <span className="block text-xs uppercase tracking-[0.12em] text-surface/60">{address.label}</span>
                                <a href={address.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                                    {address.street}, Mina Clavero
                                    <span className="sr-only"> (abre Google Maps en una pestaña nueva)</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Barra inferior */}
            <div className="border-t border-surface/15 bg-black/10">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 px-6 py-4 text-center md:flex-row">
                    <p className="text-xs text-surface/75">
                        © {new Date().getFullYear()} Lo Nuestro. Todos los derechos reservados.
                    </p>
                    <p className="text-xs text-surface/75">
                        Sitio diseñado y desarrollado por <span className="font-semibold text-surface/95">Matías Buffa</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default FooterComponent;
