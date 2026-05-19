import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export default function NewChessPlayer() {

  const navigate = useNavigate()

  function SubmitPlayer(event) {
    event.preventDefault();

    let data = {
        name : document.getElementById("nev").value,
        birth_date : document.getElementById("szul").value, 
        world_ch_won: document.getElementById("world").value,
        profile_url: document.getElementById("profileurl").value,
        image_url : document.getElementById("imageurl").value
    }

    fetch("https://chess.sulla.hu/chess", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json"
        }
    })
        .then(function (res) {
          console.log(res)
            alert("Sikeres feltöltés!")
            setTimeout(() => {
                navigate("/jatekosok");
            }, 2000);
        })
        .catch(function (err) {
          console.error(err)
      })
}

  return (
    <div className='w-25'>
      <form onSubmit={SubmitPlayer}>
        <div class="mb-3">
          <label for="nev" class="form-label">Név:</label>
          <input type="text" class="form-control" id="nev"/>
        </div>
        <div class="mb-3">
          <label for="szul" class="form-label">Születési dátum:</label>
          <input type="text" class="form-control" id="szul"/>
        </div>
        <div class="mb-3">
          <label for="world" class="form-label">Nyert:</label>
          <input type="number" class="form-control" id="world"/>
        </div>
        <div class="mb-3">
          <label for="profileurl" class="form-label">Profil url:</label>
          <input type="text" class="form-control" id="profileurl"/>
        </div>
        <div class="mb-3">
          <label for="imageurl" class="form-label">Kép url:</label>
          <input type="text" class="form-control" id="imageurl"/>
        </div>
        <button type="submit" class="btn btn-primary">Felvitel</button>
      </form>
    </div>
  )
}
