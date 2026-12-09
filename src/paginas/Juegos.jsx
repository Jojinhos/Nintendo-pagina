import './Juegos.css'
import productos from '../datos/productos.json'
import Menu from '../componentes/Menu';

const games = productos.filter(producto => producto.categoria === "juegos")

function Juegos () {
    return (
        <>
    <Menu/>
    <h1>Juegos</h1>
        <div class="zona-juegos">    {/* espacio de zona donde vamos a mostrar los productos, no olvidar */}
            
            {/* Area de producto hacer memoria 🧠🧠*/}
            {games.map(game =>(
            <div class="juego-area" key={game.id}> 
                <img class="img-juego" 
                    src={game.imagen} />
                <div class="area-texto">
                    <h4 class="titulo-juego">{game.titulo}</h4>
                    <p class="precio-juego">{game.precio} €</p>
                </div>
            </div>
            ))}
            
        </div>
        </>
    )
}
export default Juegos;