import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
        <h1>Üdvözöllek!</h1>
        <Link to="/jatekosok"><button class="btn btn-outline-success me-2" type="button">Tovább a játékosokhoz</button></Link>
    </div>
  )
}
