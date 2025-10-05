import React from 'react'

const Profile = () => {
    return (
        <div className="container py-5 text-center">
            <h2>Perfil de usuario</h2>
            <p>Email: <strong>usuario@correo.com</strong></p>
            <button className="btn btn-danger mt-3"> Cerrar sesión</button>
        </div>
    )
}

export default Profile