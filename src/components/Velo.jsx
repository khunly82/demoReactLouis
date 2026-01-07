import './Velo.css'

function Velo(props) {
    return <>
        <div className='card'> 
            <img src={props.image}></img>
            <p>{props.name}</p>
            <p>{props.price}</p>
        </div>
    </>
}

export default Velo;