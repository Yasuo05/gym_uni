import { useEffect, useState } from "react"
import { ApiWebURL } from "../utils"
import { Link } from "react-router-dom"


function Seleccionados() {


  const [listaSelec, setListaSelect] = useState([])

  const [total, setTotal] = useState(0)


  useEffect(() => {
    leerServicio()
  }, [])  /* nos va aparecer en la consola 2 veces porqeu andamos en modo desarrollo */


  const leerServicio = () => {
    const datosSeleccionado = JSON.parse(sessionStorage.getItem("listaEmpleados"));
    setListaSelect(datosSeleccionado || []); // Asegurarse de que listaItems siempre sea un array
    console.log(datosSeleccionado);

  }

  const dibujarTabla = () => {
    return (
      <table className="table">
        <thead>
          <tr>
            <th className="text-center">Identificador</th>
            <th className="text-center">Imagen</th>
            <th className="text-center">Nombre</th>
            <th className="text-center">cargo</th>
            <th className="text-center">Direccion</th>
            <th className="text-center">Pais</th>
            <th className="text-center">ciudad</th>
            <th className="text-center">Codigo postal</th>
            <th className="text-center">Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {listaSelec && listaSelec.length > 0
            ? listaSelec.map(item =>
              <tr key={item.idempleado}>

                <td className="text-center align-middle">{item.idempleado}</td>
                <td className="text-center ">
                  <img src={ApiWebURL + "fotos/" + item.foto} className="img-thumbnail w-50" />
                </td>
                <td className="text-center align-middle">{item.tratamiento} {item.nombres} {item.apellidos}</td>
                <td className="text-center align-middle">{item.cargo}</td>
                <td className="text-center align-middle">{item.direccion}</td>
                <td className="text-center align-middle">{item.pais}</td>
                <td className="text-center align-middle">{item.ciudad}</td>
                <td className="text-center align-middle">{item.codigopostal}</td>
                <td className="text-center align-middle" ><i className="bi bi-x-lg icono-eliminar" title="Eliminar"
                                    onClick={() => eliminarEmpleado(item)}></i></td>
              </tr>
            )
            : (
              <tr>
                <td colSpan="9">
                  <div className="alert alert-warning text-center" role="alert">
                    Actualmente no cuenta con empleados seleccionados. Seleccione en la seccion <Link to="/empleados" className="alert-link">empleados</Link> para poder visualizarlo.
                  </div>
                </td>
              </tr>
            )
          }
        </tbody>
        {/* revisa no le se */}
        <tfoot>
          <tr>

          </tr>
        </tfoot>
      </table>
    )
  }


  /* 
  
    const calcularTotal = (datosCarrito) => {
        let sumaTotal = datosCarrito.reduce((acumulador, fila) => acumulador + fila["precio"] * fila["cantidad"], 0)
        setTotal(sumaTotal)
    }
  
   */

    const eliminarEmpleado = (item) => {
      let nuevaListaSelect = listaSelec.filter(emp => emp.idempleado !== item.idempleado);
      setListaSelect(nuevaListaSelect);
      sessionStorage.setItem("listaEmpleados", JSON.stringify(nuevaListaSelect));
      console.log("eliminado:",item)
  }
  

  const vaciarCarrito = () => {
    setListaSelect([])
    sessionStorage.removeItem("listaEmpleados")
  }
  return (
    <section id='seleccionados' className='padded'>
      <div className='container'>
        <h2>Seleccionados</h2>
        {dibujarTabla()}
        <button className="btn btn-danger " onClick={() => vaciarCarrito()}>Vaciar Carrito</button>

      </div>
    </section>
  )
}

export default Seleccionados