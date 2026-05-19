import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
        <div>
            <nav class="navbar bg-body-tertiary">
                <form class="container-fluid justify-content-start">
                    <NavLink to="/"><button class="btn btn-outline-success me-2" type="button">Főoldal</button></NavLink>
                    <NavLink to="/jatekosok"><button class="btn btn-sm btn-outline-secondary" type="button">Játékosok</button></NavLink>
                    <NavLink to="/ujjatekos"><button class="btn btn-sm btn-outline-secondary" type="button">Új játékos</button></NavLink>
                </form>
            </nav>
        </div>
    )
}
