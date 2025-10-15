import { useEffect, useState } from "react"
// import "./api.css"
import Clothes from "./clothes"

const Api = () => {

    const [ data, setData ] = useState("")

    async function getData() {
        await fetch(`https://fakestoreapi.com/products`)
					.then(res => res.json())
					.then(json => setData(json))
    } 

    useEffect(() => {
        getData();
    }, [])

    console.log(data);
    

  return (
		<header>
			<div className='container'>
				<div className='grid'>
					{Array.isArray(data) &&
						data.map(el => (
							<div className='card'>
								<img src={el.image} alt={el.title} width={300} height={300} />
								<div className='card-head'>
									<h2 className='card-title'>{el.title}</h2>
									<span className='card-price'>{el.price}$</span>
								</div>
								<p className='card-text'>{el.description}</p>
							</div>
						))}
				</div>
			</div>
		</header>
	)
}

export default Api