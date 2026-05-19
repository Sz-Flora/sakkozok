import React, { useEffect, useState } from 'react'
import Card from './Card'

export default function ChessPlayers() {
  const [jatekosok, setJatekosok] = useState([])

  useEffect(() => {
    fetch("https://chess.sulla.hu/chess")
      .then(function(response) {
          return response.json()
      })
      .then(function(data) {
          setJatekosok(data)
      })
  }, [])
  return (
    <div>
      {
        jatekosok.map(function (jatekos){
          return <Card key={jatekos.id} jatekos={jatekos}/>
        })
      }
    </div>
  )
}
