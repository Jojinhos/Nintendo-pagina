import './Header.css'

function Header() {
    return (
        <>
            <header>
                <a href="/"><h1 class="titulo">Nintendo</h1></a>
                <input class="buscador" type="text"></input>
                <a href="/login"><button class="login"  >Loggin</button></a>
                
            </header>
            
        </>
    )
}
export default Header;