import { useEffect, useState } from "react"
import { ApiWebURL } from "../utils"
import Productos from "../components/Productos"

function Tienda() {
    const [listaCategorias, setListaCategorias] = useState([])
    const [CategoriaSeleccionada, setCategoriaSeleccionada] = useState([])


    useEffect(() => {
        leerServicio()
    }, [/* para que no nos pidan valores */])  /* nos va aparecer en la consola 2 veces porqeu andamos en modo desarrollo */


    const leerServicio = () => {
        const rutaservicio = ApiWebURL+"categorias.php"
        fetch(rutaservicio)
            .then(response => response.json())
            .then(data => {
                console.log(data)
                setListaCategorias(data)
                seleccionarCategoria(data[0])
            })
    }

    const dibujarLista = () => {
        return (
            <ul className="list-group">
                {listaCategorias.map(item =>
                <li className={item.idcategoria === CategoriaSeleccionada.idcategoria
                    ?"list-group-item active"
                    :"list-group-item"
                }
                    key={item.idcategoria} 
                    title={item.descripcion}
                    onClick={() => seleccionarCategoria(item)}>
                    {item.nombre} <span className="badge text-bg-secondary" >{item.total}</span>
                </li>
                )}
            </ul>
        )
    }

    const seleccionarCategoria = (item)=>{
        console.log (item)
        setCategoriaSeleccionada(item)
    }

    return (
        <section id='tienda' className='padded'>
            <div className='container'>
                <h2>Tienda</h2>
                <div className="row">
                    <div className="col-lg-3 col-md-4">
                        <h3>Categorias</h3>
                        {dibujarLista()}
                    </div>
                    <div className="col-lg-9 col-md-8">
                        <h3>Esta es la seccion de {CategoriaSeleccionada.nombre}</h3>
                        <p>{CategoriaSeleccionada.descripcion} ({CategoriaSeleccionada.total})</p>
                        <Productos codigoCategoria={CategoriaSeleccionada.idcategoria}/>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Tienda