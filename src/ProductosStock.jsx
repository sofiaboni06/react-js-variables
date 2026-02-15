function ProductosStock() {
    
    const productos = [
        { id: 1, nombre: "Laptop", precio: 1500, stock: 5 },
        { id: 2, nombre: "Mouse", precio: 50, stock: 0 },
        { id: 3, nombre: "Teclado", precio: 100, stock: 2 }
    ];
    const estadoStock = (stock) => {
        return stock > 0
            ? <span style={{ color: "green" }}>Disponible</span>
            : <span style={{ color: "red" }}>Agotado</span>;
    };

    return (
        <div>
            <h2>Punto 5 - Control de Stock</h2>

            {
                productos.map((producto) => (
                    <div key={producto.id} style={{
                        border: "1px solid black",
                        margin: "10px",
                        padding: "10px"
                    }}>

                        <h3>{producto.nombre}</h3>
                        <p>Precio: {producto.precio}</p>

                        <p>Estado: {estadoStock(producto.stock)}</p>

                        
                        <p>
                            {producto.stock > 0 
                                ? `Quedan ${producto.stock} unidades` 
                                : "Sin unidades disponibles"}
                        </p>

                    </div>
                ))
            }

        </div>
    )
}
export default ProductosStock;