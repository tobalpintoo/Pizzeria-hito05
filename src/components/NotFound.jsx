import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
    return (
        <div className='d-flex row align-items-center notfound'>
            <h1 className='text-center'>La ruta que intentas consultar no existe:/</h1>
            <Link to='/'>Volver al inicio</Link>
        </div>
    )
}

export default NotFound