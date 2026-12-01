import './Juegos.css'
import productos from '../datos/productos.json'

const games = productos.filter(producto => producto.categoria === "juegos")

function Juegos () {
    return (
        <>
        <div class="zona-juegos">    {/* espacio de zona donde vamos a mostrar los productos, no olvidar */}
            
            {/* Area de producto hacer memoria 🧠🧠*/}
            {games.map(game =>(
            <div class="juego-area" key={game.id}> 
                <img class="img-juego" 
                    src={game.imagen} />
                
                <h4>{game.titulo}</h4>
                <p>{game.precio}</p>
            </div>
            ))}
            
        </div>
        </>
    )
}
export default Juegos;