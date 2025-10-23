import React, { Component } from 'react'
import fotoclasico from './../assets/images/humillada.jpg'

export default class Home extends Component {
    render() {
        return (
            <div>
                <h2 style={{ textAlign: "center", color: "red", padding: 30, fontFamily: "revert-layer" }}>Bienvenido a la Web Oficial del Clásico! </h2>
                <div style={{width: "100%", display: "flex", justifyContent: 'center'}}>
                    <img src={fotoclasico} />
                </div>
            </div>
        )
    }
}
