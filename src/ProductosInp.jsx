function ProductosInp() {
        const productos = [
        { id: 1, nombre: "Laptop", precio: 1500 },
        { id: 2, nombre: "Mouse", precio: 50 },
        { id: 3, nombre: "Teclado", precio: 100 }
    ];

    
    const mostrarPrecio = (precio) => {
        return precio > 100 
            ? <span style={{ color: "green" }}>{precio}</span>
            : <span style={{ color: "blue" }}>{precio}</span>;
    };

    return (
        <div>
            <h2>Punto 4 - Lista de Productos</h2>

            {
                productos.map((producto) => (
                    <div key={producto.id} style={{
                        border: "1px solid gray",
                        margin: "10px",
                        padding: "10px"
                    }}>
                        <h3>{producto.nombre}</h3>

                        <p>Precio: {mostrarPrecio(producto.precio)}</p>

                        
                        <p>
                            {producto.precio > 100 
                                ? "Producto premium" 
                                : "Producto básico"}
                        </p>

                    </div>
                ))
            }

        </div>
    )
}

export default ProductosInp;