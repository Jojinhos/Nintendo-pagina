import productos from '../datos/productos.json'

const zelda = productos.find(producto=>producto.id ===1)

function Zelda () {
    return (
        <>
            <h1>{zelda.titulo}</h1>
        </>
    )
}
export default Zelda;