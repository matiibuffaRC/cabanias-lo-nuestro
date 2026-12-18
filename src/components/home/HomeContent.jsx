import { Link } from "react-router-dom";
import { HERO_IMAGE } from "../../config/hero";
import { getWhatsAppUrl } from "../../config/contact";
import AccommodationCard from "./AccommodationCard";
import WhatsAppFloatingButton from "../shared/WhatsAppButton";
import QueHacer from "./QueHacer";
import Reveal from "../shared/Reveal";
import SectionHeading from "../shared/SectionHeading";
import useScrollImageEffect from "../../hooks/useScrollImageEffect";
import ServicesBand from "./ServicesBand";

import frenteImage from "../../assets/images/frente21.jpg";
import frenteSrcSet from "../../assets/images/frente21.jpg?w=640;960;1440&format=webp&quality=65&as=srcset";
import patioImage from "../../assets/images/patioBien.jpg";
import patioSrcSet from "../../assets/images/patioBien.jpg?w=640;960;1440&format=webp&quality=65&as=srcset";
import patioImage2 from "../../assets/images/patio3.jpeg";
import patio2SrcSet from "../../assets/images/patio3.jpeg?w=640;960;1440&format=webp&quality=65&as=srcset";

import LogoMinaClavero from "../../assets/icons/MinaClaveroLogo.png?w=576&format=webp";

const SECTIONS = [
    {
        img: patioImage,
        srcSet: patioSrcSet,
        alt: "Patio del complejo Lo Nuestro con parquizado y zona de descanso",
        title: "Complejo Lo Nuestro",
        description:
            "El lugar ideal en la entrada de Mina Clavero para recorrer los atractivos de la zona y disfrutar de unas vacaciones inolvidables.",
        route: "complejo",
        cta: "Conocer el complejo",
        tags: ["Pileta", "Parrillas", "Estacionamiento"],
    },
    {
        img: frenteImage,
        srcSet: frenteSrcSet,
        alt: "Frente de las cabañas de Lo Nuestro",
        title: "Cabañas",
        description:
            "Espacios diseñados para ofrecer una estadía cómoda y relajante. Ideales para grupos o familias de hasta 4 personas.",
        route: "cabins",
        cta: "Ver las cabañas",
        tags: ["Hasta 4 personas", "Cocina propia", "Cochera"],
    },
    {
        img: patioImage2,
        srcSet: patio2SrcSet,
        alt: "Patio frente a los dormis de Lo Nuestro",
        title: "Dormis",
        description:
            "El espacio ideal para un descanso cómodo y práctico. Con baño privado, capacidad para 4 personas y equipamiento para desayunar.",
        route: "dormis",
        cta: "Ver los dormis",
        tags: ["Hasta 4 personas", "Baño privado", "Para desayunar"],
    },
];

// Datos destacados debajo de la presentación
const STATS = [
    { value: "5 min", label: "del centro y de los ríos" },
    { value: "2 + 3", label: "cabañas y dormis" },
    { value: "Hasta 4", label: "personas por unidad" },
];

// ⚠️ Revisá que los tiempos coincidan con la realidad (en auto, desde el complejo)
const NEARBY = [
    { place: "Centro de Mina Clavero", time: "5 min" },
    { place: "Balnearios del río", time: "5 min" },
    { place: "Supermercados", time: "5 min" },
    { place: "Nono y Museo Rocsen", time: "15 min" },
];

const HERO_CHIPS = ["Pileta", "Wifi", "Parrillas", "Cochera"];

const ArrowRight = ({ className }) => (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
    </svg>
);

function HomeContent() {
    const heroRef = useScrollImageEffect();

    return (
        <div className="relative flex flex-col items-center bg-surface">
            {/* Hero: queda fijo y el resto del contenido lo tapa al scrollear */}
            <div ref={heroRef} className="sticky top-0 z-0 h-[min(86vh,46rem)] min-h-[32rem] w-full overflow-hidden">
                <div className="scroll-image-effect absolute inset-0">
                    <img
                        src={HERO_IMAGE.src}
                        srcSet={HERO_IMAGE.srcSet}
                        sizes={HERO_IMAGE.sizes}
                        alt="Pileta del complejo Lo Nuestro con los dormis al fondo"
                        fetchPriority="high"
                        className="hero-image h-full w-full object-cover object-center"
                    />
                </div>

                {/* Velo + degradé inferior, donde vive el texto */}
                <div aria-hidden="true" className="absolute inset-0 bg-[#1F3524]/25" />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#1F3524]/85 via-[#1F3524]/25 via-55% to-transparent" />

                <div className="absolute inset-x-0 bottom-16 flex flex-col items-center px-5 text-center md:bottom-20">
                    <p className="fade-down inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm md:text-sm">
                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0116 0z" />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                        Mina Clavero, Traslasierra
                    </p>
                    <h1
                        className="titles fade-down mt-4 text-4xl font-bold leading-[1.05] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.55)] sm:text-5xl md:text-6xl"
                        style={{ animationDelay: "0.1s" }}
                    >
                        Tu descanso empieza acá
                    </h1>
                    <p
                        className="fade-down mt-3 max-w-xl text-base font-medium leading-relaxed text-white/95 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)] md:text-lg"
                        style={{ animationDelay: "0.2s" }}
                    >
                        Cabañas y dormis con pileta, a 5 minutos del centro y de los ríos.
                    </p>

                    <div
                        className="fade-down mt-6 flex flex-col items-center gap-3 min-[420px]:flex-row"
                        style={{ animationDelay: "0.3s" }}
                    >
                        <a
                            href="#alojamientos"
                            className="focus-light inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-base font-bold text-primary shadow-lg transition-[translate,background-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-surface hover:shadow-xl"
                        >
                            Ver los alojamientos
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                                <path d="M12 5v14" />
                                <path d="m19 12-7 7-7-7" />
                            </svg>
                        </a>
                        <a
                            href={getWhatsAppUrl("Hola, quisiera consultar disponibilidad en Lo Nuestro")}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="focus-light inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/10 px-6 py-3 text-base font-bold text-white backdrop-blur-sm transition-[translate,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/20"
                        >
                            Consultar disponibilidad
                            <span className="sr-only">(se abre WhatsApp en una pestaña nueva)</span>
                        </a>
                    </div>

                    <ul
                        aria-label="Servicios destacados"
                        className="fade-down mt-6 hidden flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-medium text-white/95 [text-shadow:0_1px_6px_rgba(0,0,0,0.6)] sm:flex"
                        style={{ animationDelay: "0.4s" }}
                    >
                        {HERO_CHIPS.map((chip) => (
                            <li key={chip} className="inline-flex items-center gap-1.5">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 text-[#A8E6B4]">
                                    <path d="M20 6 9 17l-5-5" />
                                </svg>
                                {chip}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Todo lo que sigue se desliza por encima del hero */}
            <div className="relative z-10 -mt-8 flex w-full flex-col items-center rounded-t-4xl bg-surface shadow-[0_-14px_30px_-14px_rgba(0,0,0,0.3)]">
                {/* Presentación */}
                <section aria-labelledby="intro-title" className="w-full max-w-5xl px-5 pb-12 pt-14 md:pb-16 md:pt-20">
                    <SectionHeading
                        id="intro-title"
                        title="Lo Nuestro, complejo de alojamiento en Traslasierra"
                        lead="Somos un complejo vacacional a la entrada de Mina Clavero: el punto de partida para recorrer los ríos y las sierras del valle."
                    />
                    <Reveal as="dl" delay={0.1} className="mx-auto mt-10 grid max-w-3xl grid-cols-3 divide-x divide-primary/15">
                        {STATS.map((stat) => (
                            <div key={stat.label} className="flex flex-col-reverse items-center gap-1 px-2 text-center">
                                <dt className="text-xs leading-snug text-muted sm:text-sm">{stat.label}</dt>
                                <dd className="titles text-2xl font-bold text-primary sm:text-3xl md:text-4xl">{stat.value}</dd>
                            </div>
                        ))}
                    </Reveal>
                </section>

                <ServicesBand />

                {/* Alojamientos */}
                <section id="alojamientos" aria-labelledby="alojamientos-title" className="cv-auto mt-12 w-full scroll-mt-20 md:mt-16">
                    <SectionHeading
                        id="alojamientos-title"
                        title="Elegí tu alojamiento"
                        lead="Dos cabañas y tres dormis dentro del mismo complejo, todos con acceso a la pileta."
                        className="px-5"
                    />
                    <div className="mt-10 flex w-full flex-col gap-2">
                        {SECTIONS.map((section, index) => (
                            <AccommodationCard key={section.route} section={section} index={index} />
                        ))}
                    </div>
                </section>

                <QueHacer />

                {/* Ubicación: qué queda cerca, cómo llegar y el logo de la ciudad */}
                <section aria-labelledby="cierre-title" className="cv-auto w-full max-w-5xl px-5 pb-20 pt-6">
                    <Reveal className="grid items-center gap-8 overflow-hidden rounded-[2rem] border border-primary/10 bg-white p-6 shadow-[0_20px_40px_-28px_rgba(42,69,48,0.45)] sm:p-8 md:grid-cols-[1.3fr_1fr] md:gap-10 md:p-12">
                        <div className="text-center md:text-left">
                            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent-ink">Ubicación</p>
                            <h2 id="cierre-title" className="titles mt-2 text-3xl font-bold leading-tight text-primary lg:text-4xl">
                                En el corazón de Mina Clavero
                            </h2>
                            <p className="mt-3 text-lg text-muted">
                                A minutos de los principales atractivos del Valle de Traslasierra.
                            </p>

                            <ul className="mt-6 divide-y divide-primary/10 border-y border-primary/10 text-left">
                                {NEARBY.map((item) => (
                                    <li key={item.place} className="flex items-center justify-between gap-4 py-3">
                                        <span className="font-medium text-primary-dark">{item.place}</span>
                                        <span className="shrink-0 rounded-full bg-primary-wash px-3 py-0.5 text-sm font-semibold text-primary">
                                            {item.time}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                to="/comoLlegar"
                                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-white shadow-md shadow-primary/20 transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-primary-dark"
                            >
                                Ver cómo llegar
                                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </div>

                        <div className="relative isolate order-first flex items-center justify-center md:order-0">
                            <span aria-hidden="true" className="absolute size-52 rounded-full bg-primary-wash md:size-72" />
                            <img
                                src={LogoMinaClavero}
                                alt="Logo de la ciudad de Mina Clavero"
                                loading="lazy"
                                decoding="async"
                                className="relative size-44 object-contain md:size-64"
                            />
                        </div>
                    </Reveal>
                </section>
            </div>

            <WhatsAppFloatingButton />
        </div>
    );
}

export default HomeContent;
