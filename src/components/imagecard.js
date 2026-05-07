function ImageCard(props) {
    return(
        
        <div className="image-card">
        <img src={props.img} alt={props.alt} />
        <h2>{props.title}</h2>
        <p>{props.description}</p>
        </div>
        
    )
}
export default ImageCard;