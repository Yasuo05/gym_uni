import { useEffect, useState } from "react"
import { agregarEmpleado, ApiWebURL } from "../utils"

function Empleados() {
    const [listaEmpleados, setListaEmpleados] = useState([])


    useEffect(() => {
        leerServicio()
    }, [/* para que no nos pidan valores */])  /* nos va aparecer en la consola 2 veces porqeu andamos en modo desarrollo */


    const leerServicio = () => {
        const rutaservicio = ApiWebURL+"empleados.php"
        fetch(rutaservicio)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setListaEmpleados(data)
            })
    }

    const dibujarCuadricula = () => {

        return (
            <div className="row row-cols-xxl-5 row-cols-xl-4 row-sols-lg-3  row-cols-2 g-4">
                {listaEmpleados.map(item => 
                <div className="col" key={item.idempleado}>
                    <div className="card">
                        <img src={ApiWebURL+"fotos/"+item.foto} className="card-img-top" alt="..."/>
                            <div className="card-body">
                                <h5 className="card-title"> <i className="bi bi-person-add iconocarrito"
                                        onClick={() => agregarEmpleado(item)}
                                        title="Añadir al carrito"></i> {item.nombres} {item.apellidos} </h5>
                                
                                <p className="card-text">{item.cargo} </p>
                                
                            </div>
                    </div>
                </div>
                )}
            </div>
        )
    }




    return (
        <section id='empleados' className='padded'>
            <div className='container'>
                <h2>Empleados</h2>
                {dibujarCuadricula()}
            </div>
        </section>
    )
}

export default Empleados