import React from 'react'

const CardPizza = ({img , name, ingredients, price}) => {
    return (
        <div className="card h-100">
            <img src={img} alt={name} className="card-img-top" />
            <div className="card-body">
                <h4 className="card-title text-start fw-semibold mb-3">Pizza {name}</h4>
                <hr className='hr-card' />
                <p className="text-center card-text h4 fw-light mb-3">Ingredientes:</p>
                <ul className='list-unstyled ps-0 text-start'>
                    {ingredients.map((ingredient, idx) => (
                        <li className='mt-2' key={idx}>🍕{ingredient}</li>
                    ))}
                </ul>
                <hr className='hr-card' />
                <p className="text-center card-text h3">Precio: ${price}</p>
            <div className='d-flex justify-content-around w-100 mt-4'>
                    <button type="button" className="btn btn-outline-secondary  me-2 btn-ver">
                        Ver Más👀
                    </button>
                    <button type="button" className="btn btn-dark btn-añadir">
                        Añadir🛒
                    </button>
            </div>
            </div>
        </div>
    )
}

export default CardPizza