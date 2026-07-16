/* rfce */

import { Link } from "react-router-dom"

function MainNav() {
    return (  /* sticky-top para que se quede pagada la navegacion */
        <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top">
            <div className="container">
                <Link className="navbar-brand" to="/">Inicio</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className=" navbar-nav me-auto ">
                        {/* me-auto es para separarlo al otro lado la lista sabes */}
                        <li className="nav-item">
                            <Link className="nav-link" to="/proveedores">Proveedores</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/pedidos">Pedidos</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/directores">Directores</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/paises">Paises</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/empleados">Empleados</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/tienda">Tienda</Link>
                        </li>

                    </ul>
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link" to="/seleccionados"><i className="bi bi-person-badge-fill"></i> Seleccionados</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/carrito"><i className="bi bi-basket mover"></i> Carrito</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/"><i className="bi bi-person mover"></i> Iniciar Sesión</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
        )
}

export default MainNav