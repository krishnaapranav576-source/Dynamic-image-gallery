function Imagegallery(props){
    return(
        <div className="ig" >
            <img src={props.image} alt=""></img>
            <p>{props.title}</p>
            <p>{props.description}</p>
        </div>
    )
}
export default Imagegallery