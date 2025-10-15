import { useEffect, useState } from "react"
import "./users.css"


const Users = () => {

    const [ random, setRandom ] = useState("")
	const [ newUser, setNewUser ] = useState("")

    async function getRandom() {
        await fetch('https://randomuser.me/api/')
					.then(response => response.json())
					.then(json => setRandom(json.results))
    }

    useEffect(() => {
      getRandom();
    }, [newUser])

    console.log(random);
    

  return (
		<header>
			<div className='container'>
				{Array.isArray(random) && (
					<div className='content'>
						<div className='box'>
							<img src={random[0].picture.large} alt={random[0].name.title} />
							<h2 className="title">
								{random[0].name.title} {random[0].name.first}{' '}
								{random[0].name.last}
							</h2>
							<h2 className="info-title">Information</h2>
							<div className='info'>
								<span>My age: {random[0].dob.age}</span>
								<span>Number: {random[0].phone}</span>
								<span>My email: {random[0].email}</span>
								<span>Country: {random[0].location.country}</span>
								<span>State: {random[0].location.state}</span>
								<span>City: {random[0].location.city}</span>
							</div>
						</div>
						<button
							onClick={() => setNewUser(Math.floor(Math.random() * 100) + 1)} className="btn">
								Refresh
							</button>
					</div>
				)}
			</div>
		</header>
	)
}

export default Users