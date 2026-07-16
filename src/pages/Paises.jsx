import { useEffect, useState } from "react"
import { ApiWebURL } from "../utils"

/* 
    const [idpais, setIdpais] = useState("")
                                    <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Codigo Pais"
                                    required minLength="2" maxLength="3"
                                        value={idpais} onChange={(event) => setIdpais(event.target.value)} />
                                </div>
        formData.append("idpais",idpais)
                        setIdpais("")
*/


function Paises() {
    const [listaPaises, setListaPaises] = useState([])
    const [codpais, setCodpais] = useState("")
    const [pais, setPais] = useState("")
    const [capital, setCapital] = useState("")
    const [area, setArea] = useState("")
    const [poblacion, setPoblacion] = useState("")
    const [continente, setContinente] = useState("")



    useEffect(() => {
        leerServicio()
    }, [/* para que no nos pidan valores */])  /* nos va aparecer en la consola 2 veces porqeu andamos en modo desarrollo */


    const leerServicio = () => {
        const rutaservicio = ApiWebURL + "paises.php"
        fetch(rutaservicio)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setListaPaises(data)
            })
    }


    const dibujarTabla = () => {
        return (
            <table className="table">
                <thead>
                    <tr>
                        <th>Idpais</th>
                        <th>codigo</th>
                        <th>Pais</th>
                        <th>Capital</th>
                        <th>Area</th>
                        <th>Poblacion</th>
                        <th>Continente</th>
                    </tr>
                </thead>
                <tbody>
                    {listaPaises.length > 0 ? (
                        listaPaises.map(item => (
                            <tr key={item.idpais}>
                                <td>{item.idpais}</td>
                                <td style={{ color: item.codpais === "" ? 'red' : 'inherit' }}>
                                    {item.codpais === "" ? "No disponible" : item.codpais}
                                </td>
                                <td style={{ color: item.pais === "" ? 'red' : 'inherit' }}>
                                    {item.pais === "" ? "No disponible" : item.pais}
                                </td>
                                <td style={{ color: item.capital === "" ? 'red' : 'inherit' }}>
                                    {item.capital === "" ? "No disponible" : item.capital}
                                </td>
                                <td>{item.area}</td>
                                <td>{item.poblacion}</td>
                                <td>{item.continente}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center">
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
                            <h3 className="modal-title fs-5" id="exampleModalLabel">Nuevo Pais</h3>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <form onSubmit={(event) => insertPais(event)}>
                            <div className="modal-body">
                                {/* .mb-3*2>input.form-control */}
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Codigo Pais"
                                        required minLength="2" maxLength="3"
                                        value={codpais} onChange={(event) => setCodpais(event.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Nombre"
                                        required minLength="1" maxLength="8"
                                        value={pais} onChange={(event) => setPais(event.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Capital"
                                        required minLength="1" maxLength="20"
                                        value={capital} onChange={(event) => setCapital(event.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <input type="number" className="form-control" placeholder="Area"
                                        required minLength="1" maxLength="20"
                                        value={area} onChange={(event) => setArea(event.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <input type="number" className="form-control" placeholder="Población"
                                        required minLength="1" maxLength="8"
                                        value={poblacion} onChange={(event) => setPoblacion(event.target.value)} />
                                </div>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Continente"
                                        required minLength="1" maxLength="2"
                                        value={continente} onChange={(event) => setContinente(event.target.value)} />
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

    const insertPais = (event) => {
        event.preventDefault() /* para que no se vuelva a cargarla pagina */
        console.log(codpais + " - - " + pais + " - - " + capital + " - - " + area + " - - " + poblacion + " - - " + continente)
        const rutaservicio = ApiWebURL + "paisesinsert.php"
        let formData = new FormData()
        formData.append("codpais", codpais)
        formData.append("pais", pais)
        formData.append("capital", capital)
        formData.append("area", area)
        formData.append("poblacion", poblacion)
        formData.append("continente", continente)
        fetch(rutaservicio, {
            method: "POST",
            body: formData
        })
            .then(response => response.text())
            .then(data => {
                console.log(data)
                leerServicio()
                setCodpais("")/* para que queden vacia */
                setPais("")
                setCapital("")
                setArea("")
                setPoblacion("")
                setContinente("")/* para que queden vacia */
                document.querySelector("#insertModal .btn-close").click()
            })
    }

    return (
        <section id='paises' className='padded'>
            <div className='container'>
                <h2>Paises</h2>
                <div className="mb-3">
                    <button className="btn btn-danger btn-primary" data-bs-toggle="modal" data-bs-target="#insertModal">Nuevo Pais</button>
                </div>
                {dibujarTabla()}
                {dibujarInsertModal()}

            </div>
        </section>
    )
}

export default Paises