import { useEffect, useState } from "react"
import { ApiWebURL } from "../utils"
import "./Directores.css"

function Directores() {
    const [listaDirectores, setListaDirectores] = useState([])
    const [iddirector, setIddirector] = useState("")
    const [nombres, setNombres] = useState("")
    const [peliculas, setPeliculas] = useState("")


    useEffect(() => {
        leerServicio()
    }, [/* para que no nos pidan valores */])  /* nos va aparecer en la consola 2 veces porqeu andamos en modo desarrollo */


    const leerServicio = () => {
        const rutaservicio = ApiWebURL + "directores.php"
        fetch(rutaservicio)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setListaDirectores(data)
            })
    }

    const dibujarTabla = () => {
        return (
            <table className="table">
                <thead>
                    <tr>
                        <th>codigo</th>
                        <th>Nombres</th>
                        <th>Directores</th>
                        <th></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {listaDirectores.length > 0 ? (
                        listaDirectores.map(item => (
                            <tr key={item.iddirector}>
                                <td>{item.iddirector}</td>
                                <td>{item.nombres}</td>
                                <td>{item.peliculas}</td>
                                <td><i className="bi bi-pencil" title="Editar" data-bs-toggle="modal" data-bs-target="#updateModal"></i></td>
                                <td><i className="bi bi-x-lg" title="Eliminar"></i></td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center">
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

    const dibujarInsertModal = () => {
        return (
            <div className="modal fade" id="insertModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title fs-5" id="exampleModalLabel">Nuevo Director</h3>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={(event) => insertDirector(event)}>
                            <div className="modal-body">
                                {/* .mb-3*2>input.form-control */}
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Nombres"
                                        required minLength="2" maxLength="15"
                                        value={nombres} onChange={(event) => setNombres(event.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Peliculas"
                                        required minLength="1" maxLength="20"
                                        value={peliculas} onChange={(event) => setPeliculas(event.target.value)} />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                                <button type="submit" className="btn btn-danger"  >Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        )
    }



    const dibujarUpdateModal = () => {
        return (
            <div className="modal fade" id="updateModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title fs-5" id="exampleModalLabel">Actualizar Director</h3>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={(event) => updateDirector(event)}>
                            <div className="modal-body">
                                {/* .mb-3*2>input.form-control */}
                                <div className="mb-3">
                                    <input type="text" className="form-control"
                                        readOnly
                                        value={iddirector} />
                                </div>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Nombres"
                                        required minLength="2" maxLength="15"
                                        value={nombres} onChange={(event) => setNombres(event.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Peliculas"
                                        required minLength="1" maxLength="20"
                                        value={peliculas} onChange={(event) => setPeliculas(event.target.value)} />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                                <button type="submit" className="btn btn-primary"  >Guardar</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        )
    }


    const updateDirector = (event) => {

    }



    const insertDirector = (event) => {
        event.preventDefault() /* para que no se vuelva a cargarla pagina */
        console.log(nombres + " - - " + peliculas)
        const rutaservicio = ApiWebURL + "directoresinsert.php"
        let formData = new FormData()
        formData.append("nombres", nombres)
        formData.append("peliculas", peliculas)
        fetch(rutaservicio, {
            method: "POST",
            body: formData
        })
            .then(response => response.text())
            .then(data => {
                console.log(data)
                leerServicio()
                setNombres("")/* para que queden vacia */
                setPeliculas("")/* para que queden vacia */
                document.querySelector("#insertModal .btn-close").click()
            })
    }

    return (
        <section id='directores' className='padded'>
            <div className='container'>
                <h2>Directores</h2>
                <div className="mb-3">
                    <button className="btn btn-primary btn-danger" data-bs-toggle="modal" data-bs-target="#insertModal">Nuevo Director</button>
                </div>
                {dibujarTabla()}
                {dibujarInsertModal()}
                {dibujarUpdateModal()}
            </div>
        </section>
    )
}

export default Directores