import { useEffect } from "react"
import { useState } from "react"
import { ApiWebURL } from "../utils"


function Envios() {

    const [listaEnvios, setListaEnvios] = useState([])




    useEffect(() =>{
        leerServicio()
    },[/* para que no nos pidan valores */])  /* nos va aparecer en la consola 2 veces porqeu andamos en modo desarrollo */

    
/* no es la forma tan cool
function leerServicio(){
    
}
*/

const leerServicio=() => {
    const rutaservicio=ApiWebURL+"envios.php"
    fetch(rutaservicio)
        .then(response => response.json())
        .then(data => {
            console.log(data)
            setListaEnvios(data)
        })
}




    return (
        <section className='padded'>
            <div className='container'>
                <h2>Envios</h2>
                <table className="table">
                <thead>
                <tr>
                    <th>codigo</th>
                    <th>Nombre</th>
                    <th>Telefono</th>
                    <th>Latitud</th>
                    <th>Longitud</th>
                </tr>
                </thead>
                <tbody>
                {listaEnvios.map(item => 
                    <tr key={item.idempresaenvio}>
                        <td>{item.idempresaenvio}</td>
                        <td>{item.nombre}</td>
                        <td>{item.telefono}</td>
                        <td>{item.latitud}</td>
                        <td>{item.longitud}</td>
                    </tr>)}
                </tbody>
                </table>
            </div>
        </section>)
}

export default Envios