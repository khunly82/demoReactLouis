import { NavLink } from "react-router"

function Home() {
    return <>
        <p>Page d'accueil</p>

        <NavLink to="/test">
            <button>Continuer ...</button>
        </NavLink> 
    </>
}

export default Home