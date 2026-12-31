import { Link } from "react-router";
import { buttonVariants } from "@heroui/react";

export function PaginaSinPermisos() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-hierro-950 px-5">
      <div className="max-w-md text-center">
        <p className="etiqueta">Acceso restringido</p>

        <h1 className="titulo-xl mt-4 text-7xl text-hueso sm:text-8xl">403</h1>

        <h2 className="mt-4 font-titulos text-xl tracking-[0.2em] text-hierro-200 uppercase">
          Acceso prohibido
        </h2>

        <p className="mt-3 text-sm text-hierro-400">
          No tenés autorización para acceder al contenido solicitado. <br />
          Volvé al inicio para continuar navegando.
        </p>

        <div className="mt-8">
          <Link
            to="/"
            className={buttonVariants({
              variant: "primary",
              size: "lg",
            })}
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}

export default PaginaSinPermisos;
