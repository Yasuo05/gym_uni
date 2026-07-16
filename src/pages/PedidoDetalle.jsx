import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ApiWebURL } from '../utils'
import nofoto from "./../assets/images/nofoto.jpg"
import "./PedidoDetalle.css"

function PedidoDetalle() {
    const params = useParams()
    console.log(params)
    const [pedidoSeleccionado, setPedidoSeleccionado] = useState([])

    useEffect(() => {
        leerServicio()
    }, [])

    const leerServicio = () => {
        const rutaservicio = ApiWebURL + "pedidosdetalle.php?idpedido=" + params.idpedido
        fetch(rutaservicio)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setPedidoSeleccionado(data)
            })
    }




    return (
        <div className='container padded'>
            <h5 className="card-title"> Productos del Pedido: {params.idpedido}</h5>
            <div className="col-lg-12 col-md-12">

                <div className="row row-cols-xxl-4 row-cols-xl-3 row-cols-lg-3 row-cols-2 g-4 mb-4 mt-4">
                    {pedidoSeleccionado.map(item =>

                        <div className="col" key={item.idproducto}>

                            <div className="card text-center h-100 animate-card">
                                <img src={item.imagenchica === null ? nofoto : ApiWebURL + item.imagenchica}
                                    className="card-img-top" alt="Imagen del producto" />
                                <div className="card-body prpedido">
                                <p className="card-subtitle mb-2 text-muted">Producto ID: {item.idproducto}</p>
                                    <p className="card-text" style={{fontSize: "20px", color:"var(--color5)"}}>{item.nombre}</p>
                                    <p className="card-text">Detalle: {item.detalle}</p>
                                    <p className="card-text">Precio: S/{item.precio}</p>
                                    <p className="card-text">Cantidad: {item.cantidad}</p>
                                    <p className="card-text">Detalle: {item.detalle}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default PedidoDetalle