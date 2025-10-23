import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'
import Global from './Global'
import axios from 'axios'

export default class Menu extends Component {

    state = {
        equipos: []
    }

    loadEquipos = () => {
        console.log("Accediendo al servicio(Equipos)")
        let request = "api/Equipos"
        axios.get(Global.api+request).then(response=>{
            console.log("Equipos recibidos!")
            this.setState({
                equipos: response.data
            })
        })
    }

    componentDidMount = () =>{
        this.loadEquipos()
    }
 
    render() {
        return (
            <div>
                <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css"></link>
                <nav className="navbar navbar-expand-lg bg-danger">
                    <div className="container-fluid">
                        <a className="navbar-brand text-white" href="#">BET TAJAMAR365</a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <NavLink className="nav-link text-white" to={"/"}>Home</NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link text-white" to={"#"}>Apuestas</NavLink>
                                </li>
                                <li className="nav-item dropdown">
                                    <a className="text-white nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Equipos
                                    </a>
                                    <ul className="dropdown-menu bg-danger">
                                        {
                                            this.state.equipos.map((equipo,index)=>{
                                                return <li key={index}><NavLink className={"dropdown-item text-white bg-danger"} to={"/equipo/"+equipo.idEquipo}>{equipo.nombre}</NavLink></li>
                                            })
                                        }
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        )
    }
}
