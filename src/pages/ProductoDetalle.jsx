import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import nofoto from "./../assets/images/nofoto.jpg"
import { ApiWebURL } from "../utils"



function ProductoDetalle() {
    const params = useParams()
    console.log(params)
    const [productoSeleccionado, setProductoSeleccionado] = useState([])

    useEffect(() => {
        leerServicio()
    }, [])

    const leerServicio = () => {
        const rutaservicio = ApiWebURL + "productos.php?idproducto=" + params.idproducto
        fetch(rutaservicio)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setProductoSeleccionado(data[0])
            })
    }
    return (
        <section className='padded'>
            <div className='container'>
                <h2>{productoSeleccionado.nombre}</h2>
                <div className="row">
                    <div className="col">
                        <img src={productoSeleccionado.imagengrande === null
                            ? nofoto
                            : ApiWebURL + productoSeleccionado.imagengrande
                        } className="img-fluid" alt="..." />

                    </div>
                    <div className="col">
                        <table className="table">
                            <tr>
                                <th>Detalle</th>
                                <td>{productoSeleccionado.detalle}</td>
                            </tr>
                            <tr>
                                <th>Proveedor</th>
                                <td>{productoSeleccionado.proveedor}</td>
                            </tr>
                            <tr>
                                <th>Stock</th>
                                <td>{productoSeleccionado.unidadesenexistencia}</td>
                            </tr>
                            <tr>
                                <th>Precio</th>
                                <td>S/ {
                                    productoSeleccionado.preciorebajado === "0"
                                        ? parseFloat(productoSeleccionado.precio).toFixed(2)
                                        : parseFloat(productoSeleccionado.preciorebajado).toFixed(2)}
                                    <span className="precio-anterior">
                                        {productoSeleccionado.preciorebajado === "0"
                                            ? ""
                                            : "S/ " + parseFloat(productoSeleccionado.precio).toFixed(2)
                                        }
                                    </span></td>
                            </tr>
                            <tr>
                                <th>Pais</th>
                                <td>{productoSeleccionado.pais}</td>
                            </tr>
                        </table>
                        <h3>Descripccion</h3>
                        <div dangerouslySetInnerHTML={{ __html: productoSeleccionado.descripcion }}></div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProductoDetalle