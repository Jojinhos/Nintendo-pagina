import './Login.css'
function Login () {
    return (
        <>
        <div class="formulario-area">
            <form method='post'>
                <h1>Login</h1>
                <div class="area-form-top">
                    <div class="area-form-top-izq">
                        <p>Nombre:</p>
                        <input type="text"></input>
                    </div>
                    <div class="area-form-top-der">
                        <p>Apellidos:</p>
                        <input type="text"></input>
                    </div>                    
                </div>
                
            </form>
        </div>
        </>
    )
}
export default Login;