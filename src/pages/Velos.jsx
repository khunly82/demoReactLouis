import axios from "axios";
import { useEffect, useState } from "react"
import Velo from "../components/velo";

function Velos() {

    // créer une variable qui sera affichée dans react
    const [velos, setVelos] = useState([]);

    // au debut se connecter à l'api des vélos et les recupérer
    useEffect(() => {
        axios.get("https://mojovelo.be/wp-json/wp/v2/bikes")
            .then(response => setVelos(response.data))
    }, []);

    return <>
    {/* parcourir les velos et afficher une card */}
        <p>{velos.map(v => <Velo 
                name={v.title.rendered} 
                price={v.acf.prix} 
                image={v.yoast_head_json.og_image[0].url}
            />)}
        </p>
    </>
}

export default Velos