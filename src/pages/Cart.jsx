import React from 'react'
import { pizzaCart } from '../assets/utils/pizzas'
import { useState } from 'react'

const Cart = () => {
    const [cart, setCart] = useState(pizzaCart)

    const incremento = (id) => {
        setCart(cart.map(item =>
            item.id === id
                ? { ...item, count: item.count + 1 }
                : item
        ))
    }


    const decremento = (id) => {
        setCart(cart
            .map(item =>
            item.id === id
                ? { ...item, count: item.count - 1 }
                : item
            )
            .filter(item => item.count > 0)
        )
    }


    const total = cart.reduce((acum, item) => acum + item.price * item.count, 0)

    return (
        <div className="container my-5 carrito">
            <h3 className="mb-4 mt-5 text-start">Detalles del pedido: </h3>
                <ul className="list-group mb-4">
                    {cart.map(item => (
                        <li key={item.id} className="list-group-item d-flex align-items-center justify-content-between border-0 mb-3">
                            <div className="d-flex align-items-center">
                                <img src={item.img} alt={item.name} className='img-carrito'/>
                                <div className='d-flex'>
                                    <h4 className="mb-1">{item.name}</h4>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <p className="mb-0 pe-3 fw-semibold text-center fs-4">${item.price}</p>
                                <button className="btn btn-outline-secondary btn-sm me-2 p-3 border-danger fw-bold" onClick={() => decremento(item.id)}><span className='text-danger'>-</span></button>
                                <span className="mx-2">{item.count}</span>
                                <button className="btn btn-outline-secondary btn-sm ms-2 p-3 border-info fw-bold" onClick={() => incremento(item.id)}><span className='text-info'>+</span></button>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="d-flex justify-content-start align-items-start flex-column">
                    <h4 className='mb-4 fs-2'>Total: ${total}</h4>
                <button className="btn btn-dark ">Pagar</button>
                </div>
        </div>
    )
}

export default Cart