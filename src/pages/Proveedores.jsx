import { useEffect, useState } from "react"
import { ApiWebURL } from "../utils"

function Proveedores() {
    const [listaProveedores, setListaProveedores] = useState([])
    const [proveedorSeleccionado, setProveeSeleccionado] = useState([])


    useEffect(() => {
        leerServicio()
    }, [/* para que no nos pidan valores */])  /* nos va aparecer en la consola 2 veces porqeu andamos en modo desarrollo */


    const leerServicio = () => {
        const rutaservicio = ApiWebURL + "proveedores.php"
        fetch(rutaservicio)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setListaProveedores(data)
            })
    }

    const leerProveeSeleccionado = (idproveedor) => {
        const rutaservicio = ApiWebURL + "proveedores.php?id=" + idproveedor
        fetch(rutaservicio)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                const proveedorSeleccionado = data.find(prov => prov.idproveedor === idproveedor)
                setProveeSeleccionado(proveedorSeleccionado);
            })
    }

    const dibujarTabla = () => {
        return (
            <table className="table">
                <thead>
                    <tr>
                        <th>codigo</th>
                        <th>Empresa</th>
                        <th>contacto</th>
                        <th>Ciudad</th>
                        <th>País</th>
                        <th>Visualización</th>
                    </tr>
                </thead>
                <tbody>
                    {listaProveedores.length > 0 ? (
                        listaProveedores.map(item => (
                            <tr key={item.idproveedor}>
                                <td className="align-middle">{item.idproveedor}</td>
                                <td className="align-middle">{item.nombreempresa}</td>
                                <td className="align-middle">{item.nombrecontacto}</td>
                                <td className="align-middle">{item.ciudad}</td>
                                <td className="align-middle">{item.pais}</td>
                                <td className="text-center align-middle">
                                    <i
                                        className="bi bi-eye-fill icono-ver"
                                        onClick={() => leerProveeSeleccionado(item.idproveedor)}
                                        data-bs-toggle="modal"
                                        data-bs-target="#vistaRapidaModal"
                                        title="Observar"
                                    ></i>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="text-center">
                                <div className="spinner-border text-danger" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        )
    }



    const dibujarVistaRapidaModal = () => {
        return (
            <div className="modal fade" id="vistaRapidaModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title fs-5" id="exampleModalLabel">{proveedorSeleccionado.nombreempresa}</h3>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <div className="row">
                                <div className="col">
                                    <table className="table">
                                        <tbody>{/* para que sea vea en tabla */}
                                            <tr>
                                                <th>Nombre contactual</th>
                                                <td >{proveedorSeleccionado.nombrecontacto}</td>
                                            </tr>
                                            <tr>
                                                <th>Cargo</th>
                                                <td >{proveedorSeleccionado.cargocontacto}</td>
                                            </tr>
                                            <tr>
                                                <th>Direccion</th>
                                                <td style={{ color: proveedorSeleccionado.direccion === null ? 'red' : 'inherit' }} >{proveedorSeleccionado.direccion === null
                                                    ? "No disponible"
                                                    : proveedorSeleccionado.direccion
                                                }</td>
                                            </tr>
                                            <tr>
                                                <th>Ciudad</th>
                                                <td style={{ color: proveedorSeleccionado.ciudad === null ? 'red' : 'inherit' }}>{proveedorSeleccionado.ciudad === null
                                                    ? "No disponible"
                                                    : proveedorSeleccionado.ciudad}</td>
                                            </tr>
                                            <tr>
                                                <th>Region</th>
                                                <td style={{ color: proveedorSeleccionado.region === null ? 'red' : 'inherit' }}>{proveedorSeleccionado.region === null
                                                    ? "No disponible"
                                                    : proveedorSeleccionado.region}</td>
                                            </tr>
                                            <tr>
                                                <th>Codigo Postal</th>
                                                <td style={{ color: proveedorSeleccionado.codigopostal === null ? 'red' : 'inherit' }}>{proveedorSeleccionado.codigopostal === null
                                                    ? "No disponible"
                                                    : proveedorSeleccionado.codigopostal}</td>
                                            </tr>
                                            <tr>
                                                <th>Pais</th>
                                                <td style={{ color: proveedorSeleccionado.pais === null ? 'red' : 'inherit' }}>{proveedorSeleccionado.pais === null
                                                    ? "No disponible"
                                                    : proveedorSeleccionado.pais}</td>
                                            </tr>
                                            <tr>
                                                <th>Telefono</th>
                                                <td style={{ color: proveedorSeleccionado.telefono === null ? 'red' : 'inherit' }}>{proveedorSeleccionado.telefono === null
                                                    ? "No disponible"
                                                    : proveedorSeleccionado.telefono}</td>
                                            </tr>
                                            <tr>
                                                <th>Fax</th>
                                                <td style={{ color: proveedorSeleccionado.fax === null ? 'red' : 'inherit' }}>{proveedorSeleccionado.fax === null
                                                    ? "No disponible"
                                                    : proveedorSeleccionado.fax}</td>
                                            </tr>

                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }


    return (
        <section id='proveedores' className='padded'>
            <div className='container'>
                <h2>Proveedores</h2>
                {dibujarTabla()}
                {dibujarVistaRapidaModal()}
            </div>
        </section>
    )
}

export default Proveedores