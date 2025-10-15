import "./api.css"

const Clothes = ({ image, title, price, description }) => {


  return (
		<div className='card'>
			<img src={image} alt={title} width={300} height={300} />
			<div className='card-head'>
				<h2 className='card-title'>{title}</h2>
				<span className='card-price'>{price}$</span>
			</div>
			<p className='card-text'>{description}</p>
		</div>
	)
}

export default Clothes