import React from 'react'
import { Link } from 'react-router-dom'

export default function Card({jatekos}) {
    return (
        <div>
            <div class="card" style={{width: "18rem"}}>
                <img class="card-img-top" src={jatekos.image_url} alt="Card image cap"/>
                    <div class="card-body">
                        <h5 class="card-title">{jatekos.name}</h5>
                        <p class="card-text">{jatekos.birth_date}</p>
                        <p class="card-text">{jatekos.world_ch_won}</p>
                        <p class="card-text">{jatekos.profile_url}</p>
                        <p><Link to={"/jatekos/"+jatekos.id}><i class="bi bi-eye-fill"></i></Link></p>
                    </div>
            </div>
        </div>
    )
}
