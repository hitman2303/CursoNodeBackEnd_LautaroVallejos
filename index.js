//con npm init -y creaste el package.json
// package.json: con start inicia desde index.js y con type especificamos que es un modulo
async function obtenerProduc(){
    try{
        const response = await fetch('https://fakestoreapi.com/products' ,{
            method: "GET"
        }) //solicitud y obtencion de productos de fakestoreapi
        const data = await response.json() //la respuesta la pasamos a un json
        console.log (data)
    }catch(error){
            console.log (error)
    }
}

async function solounProducto(params) {
    try{
        const responses = await fetch('https://fakestoreapi.com/products/1' ,{
            method: "GET"
        }) //solicitud y obtencion de productos de fakestoreapi
        const data = await responses.json() //la respuesta la pasamos a un json
        console.log (data)
    }catch(error){
        console.log(error)
    }
}

//solounProducto()
//obtenerProduc()

//agregar un nuevo producto propio
async function agregarProductos(productos){
    try{
        const response = await fetch(`https://fakestoreapi.com/products/${id}` ,{
            method: "POST",
            headers:{
                "Content-type": "application/json"
            },
            body: JSON.stringify(productos)
        }) //solicitud y obtencion de productos de fakestoreapi
        const data = await response.json() //la respuesta la pasamos a un json
        console.log (data)
    }
    catch(error){
        console.log(error)
    }
}
async function eliminarProducto(id) {
        try{
            const response = await fetch(`https://fakestoreapi.com/products/${id}` ,{
            method: "DELETE",
        })
        const data = await response.json() //la respuesta la pasamos a un json
        console.log (data)
    }catch(error){
        console.log (error)
    }
}
async function actualizarProducto(producto) {
        try{
            const response = await fetch(`https://fakestoreapi.com/products/${producto.id}` ,{
            method: "PUT",
            headers:{
                "Content-type": "application/json"
            },
            body: JSON.stringify(productos)
        }) 

        const data = await response.json() //la respuesta la pasamos a un json
        console.log (data)
    }catch(error){
        console.log (error)
    }
}
agregarProductos({ 
"id": 23,
"title": "Prueba",
"price": 109.95,
"description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
"category": "ejemplo",
"image": "http://example.com"
})
solounProducto(23)
actualizarProductos({ 
"id": 23,
"title": "Prueba actualizada",
"price": 109.95,
"description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
"category": "ejemplo actualizado",
"image": "http://example.com"
})
eliminarProducto(23)
