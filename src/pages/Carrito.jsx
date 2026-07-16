import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function Carrito() {

    const [listaItems, setListaItems] = useState([])

    const [total, setTotal] = useState(0)


    useEffect(() => {
        leerServicio()
    }, [])  /* nos va aparecer en la consola 2 veces porqeu andamos en modo desarrollo */


    const leerServicio = () => {
        const datosCarrito = JSON.parse(sessionStorage.getItem("carritocompras"));
        setListaItems(datosCarrito || []); // Asegurarse de que listaItems siempre sea un array
        console.log(datosCarrito);
        if (datosCarrito) { // Verificación añadida
            calcularTotal(datosCarrito); // Solo llamamos a calcularTotal si datosCarrito no es null
        }
    }

    const dibujarTabla = () => {
        return (
            <table className="table">
                <thead>
                    <tr>
                        <th>codigo</th>
                        <th>Producto</th>
                        <th className="text-end">Precio</th>
                        <th className="text-end">Cantidad</th>
                        <th className="text-end">Subtototal</th>
                        <th className="text-center">Eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    {listaItems && listaItems.length > 0
                        ? listaItems.map(item =>
                            <tr key={item.idproducto}>
                                <td>{item.idproducto}</td>
                                <td>{item.nombre}</td>
                                <td className="text-end">{Number(item.precio).toFixed(2)}</td>
                                <td className="text-end">{item.cantidad}</td>
                                <td className="text-end">{(item.precio * item.cantidad).toFixed(2)}</td>
                                <td className="text-center" ><i className="bi bi-x-lg icono-eliminar" title="Eliminar"
                                    onClick={() => eliminarItem(item)}></i></td>
                            </tr>
                        )
                        : (
                            <tr>
                                <td colSpan="6">
                                    <div className="alert alert-warning text-center" role="alert">
                                        Tu carrito está actualmente vacío, vaya a la seccion de <Link to="/Tienda" className="alert-link">Tienda</Link> para poder llenarlo.
                                    </div>
                                </td>
                            </tr>
                        )
                    }
                </tbody>
                {/* revisa no le se */}
                <tfoot>
                    <tr>
                        <th colSpan="4" className="text-end"> Total </th>
                        <th className="text-end">{total.toFixed(2)}</th>
                    </tr>
                </tfoot>
            </table>
        )
    }



    /* no le entendi ushcale */
    const eliminarItem = (item) => {
        let carritoMenos = listaItems.filter(itemCart => itemCart.idproducto !== item.idproducto)
        setListaItems(carritoMenos)
        sessionStorage.setItem("carritocompras", JSON.stringify(carritoMenos))
        calcularTotal(carritoMenos)
    }
    const calcularTotal = (datosCarrito) => {
        let sumaTotal = datosCarrito.reduce((acumulador, fila) => acumulador + fila["precio"] * fila["cantidad"], 0)
        setTotal(sumaTotal)
    }

    const vaciarCarrito = () => {
        setListaItems([])
        sessionStorage.removeItem("carritocompras")
        setTotal(0)
    }

    return (
        <section className='padded'>
            <div className='container'>
                <h2>Carrito de Compras</h2>
                {dibujarTabla()}
                <button className="btn btn-danger " onClick={() => vaciarCarrito()}>Vaciar Carrito</button>
            </div>
        </section>
    )
}

export default Carrito