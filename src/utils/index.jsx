export const ApiWebURL = "https://servicios.campus.pe/"




export const agregarCarrito=(item,cantidadProducto) =>{
    item.cantidad=Number(cantidadProducto)
    item.precio= item.preciorebajado === "0" ?item.precio  :item.preciorebajado
    console.log(item)
    let carrito=[]

    if (sessionStorage.getItem("carritocompras")){
        carrito=JSON.parse(sessionStorage.getItem("carritocompras"))
        let index = -1
        for (let i=0; i<carrito.length; i++){
            if(item.idproducto===carrito[i].idproducto){
                index=i
                break
            }
        }
        if (index===-1){
            carrito.push(item)
        }else{
            carrito[index].cantidad += Number(cantidadProducto)
        }
    }else{
        carrito.push(item)
    }

    sessionStorage.setItem("carritocompras",JSON.stringify(carrito))
    /* sessionStorage solo si lo mantenemos abierto se guarda
    localStorage se guarda aun cerrado la sesiono*/
}

export const agregarEmpleado = (persona) => {

console.log("Ingresado",persona);


    // Obtener lista de empleados de sessionStorage si existe
    let empleados = JSON.parse(sessionStorage.getItem("listaEmpleados")) || [];

    // Verificar si el empleado ya existe en la lista
    const empleadoExistente = empleados.find(emp => emp.idempleado === persona.idempleado);
    if (empleadoExistente) {
        console.warn("El empleado ya está en la lista:", persona);
        return;
    }

    // Agregar la persona a la lista de empleados
    empleados.push(persona);

    // Guardar la lista actualizada en sessionStorage
    sessionStorage.setItem("listaEmpleados", JSON.stringify(empleados));
}
