import { useEffect, useState } from "react"
import { ApiWebURL } from "../utils"
import { Link } from "react-router-dom"  /* Muy importante */

function Pedidos() {
    const [listaPedidos, setListaPedidos] = useState([])


    useEffect(() => {
        leerServicio()
    }, [/* para que no nos pidan valores */])  /* nos va aparecer en la consola 2 veces porqeu andamos en modo desarrollo */


    const leerServicio = () => {
        const rutaservicio = ApiWebURL + "pedidos.php"
        fetch(rutaservicio)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setListaPedidos(data)
            })
    }

    const dibujarTabla = () => {
        return (
            <table className="table">
                <thead>
                    <tr>
                        <th className="text-center">codigo</th>
                        <th className="text-center">Fechas</th>
                        <th className="text-center">Usuario</th>
                        <th className="text-center">Nombre</th>
                        <th className="text-center">Total</th>
                        <th className="text-center">Detalles</th>
                    </tr>
                </thead>
                <tbody>


                    {listaPedidos.length > 0 ? (
                        listaPedidos.map(item => (
                            <tr key={item.idpedido}>
                                <td className="text-center">{item.idpedido}</td>
                                <td className="text-center">{item.fechapedido}</td>
                                <td className="text-center">{item.usuario}</td>
                                <td className="text-center">{item.nombres}</td>
                                <td className="text-center">{item.total}</td>
                                <td className="text-center">
                                    <Link to={"/pedidodetalle/" + item.idpedido}>
                                        <i className="bi bi-file-earmark-spreadsheet-fill pintar"></i>
                                    </Link>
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

    return (
        <section id='pedidos' className='padded'>
            <div className='container'>
                <h2>Pedidos</h2>
                {dibujarTabla()}
            </div>
        </section>
    )
}

export default Pedidos