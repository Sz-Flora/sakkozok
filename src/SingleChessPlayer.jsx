import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function SingleChessPlayer() {
    const [jatekos, setJatekos] = useState([])
    const {id} = useParams({})

    useEffect(() => {
        fetch("https://chess.sulla.hu/chess/"+id)
          .then(function(response) {
              return response.json()
          })
          .then(function(data) {
              setJatekos(data)
          })
      }, [])
    
  return (
    <div>
        <div class="card" style={{width: "18rem"}}>
                <img class="card-img-top" src={jatekos.image_url} alt="Card image cap"/>
                    <div class="card-body">
                        <h5 class="card-title">{jatekos.nev}</h5>
                        <p class="card-text">{jatekos.birth_date}</p>
                        <p class="card-text">{jatekos.world_ch_won}</p>
                        <p class="card-text">{jatekos.profile_url}</p>
                        <Link to="/jatekosok"><button class="btn btn-sm btn-outline-secondary" type="button">Vissza</button></Link>
                    </div>
            </div>
    </div>
  )
}
