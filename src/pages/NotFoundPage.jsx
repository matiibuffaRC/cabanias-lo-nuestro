import { Link } from "react-router-dom";
import { accommodation } from "../data/accommodation";

function NotFoundPage() {
    return (
        <section className="relative isolate flex min-h-[85vh] flex-col items-center justify-center overflow-hidden bg-surface px-5 pb-16 pt-28 text-center">
            <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 -z-10 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(110_155_114/0.2),transparent)]" />

            {/* Sierras dibujadas: guiño al paisaje de Traslasierra */}
            <svg aria-hidden="true" viewBox="0 0 220 90" className="h-20 w-auto text-primary/80 md:h-24">
                <circle cx="160" cy="24" r="12" className="fill-sand/80" />
                <path d="M0 88 L58 30 L92 62 L128 18 L190 88 Z" fill="currentColor" />
                <path d="M58 30 L70 42 L62 46 L50 38 Z M128 18 L142 34 L132 38 L118 30 Z" className="fill-white/70" />
            </svg>

            <p aria-hidden="true" className="titles mt-4 text-[4.5rem] font-bold leading-none text-primary/70 md:text-[6rem]">404</p>
            <h1 className="titles mt-2 text-3xl font-bold text-primary">
                <span className="sr-only">Error 404: </span>Te perdiste en las sierras
            </h1>
            <p className="mt-3 max-w-md text-muted">
                No encontramos esta página. Puede que el enlace esté mal escrito o que ya no exista. Te dejamos algunos atajos:
            </p>

            <ul className="mt-6 flex flex-wrap justify-center gap-2">
                {accommodation.map((item) => (
                    <li key={item.slug}>
                        <Link
                            to={`/alojamiento/${item.slug}`}
                            className="inline-block rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm transition-colors hover:border-primary/40 hover:bg-primary-wash"
                        >
                            {item.shortTitle}
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                    to="/"
                    className="rounded-full bg-primary px-6 py-3 font-bold text-white shadow-md transition-colors hover:bg-primary-dark"
                >
                    Ir al inicio
                </Link>
                <Link
                    to="/contact"
                    className="rounded-full border border-primary/30 px-6 py-3 font-bold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
                >
                    Contactarnos
                </Link>
            </div>
        </section>
    );
}

export default NotFoundPage;
