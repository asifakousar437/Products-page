
const Products = ({title,price,image,onAddToCart}) => {
    return(
        <>
        <div className="card">
            <img src={image} alt="Headphones" />
            <h3>{title}</h3>
            <p>{price}</p>
            <button type="button" onClick={onAddToCart}>Add Cart</button>
        </div>
        </>

    )
}

export default Products