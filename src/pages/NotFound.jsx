import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="not-found">
            <h1>404</h1>

            <h2>Portal perdido</h2>

            <p>
                Parece que te aventuraste a una
                dimensión desconocida.
            </p>

            <Link to="/">
                <button>
                    Volver al Inicio
                </button>
            </Link>
        </div>

    );
}

export default NotFound;