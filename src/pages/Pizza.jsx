import { useEffect, useState } from "react";

const Pizza = () => {
    const [pizza, setPizza] = useState({ ingredients: [] });

    useEffect(() => {
        const fetchPizza = async () => {
        const response = await fetch("http://localhost:5000/api/pizzas/p001");
        const data = await response.json();
        setPizza(data);
        };

        fetchPizza();
    }, []);

    return (
        <main className="container my-5">
        <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow">
                <img src={pizza.img} alt={pizza.name} className="card-img-top" />
                <div className="card-body">
                <h2 className="card-title">Pizza {pizza.name}</h2>
                <p className="card-text">{pizza.desc}</p>

                <h5 className="mt-3">Ingredientes:</h5>
                <ul className="list-unstyled ps-0 text-center">
                    {pizza.ingredients.map((ing, i) => (
                    <li key={i}>🍕{ing}</li>
                    ))}
                </ul>

                <p className="fw-bold fs-4 text-success mt-3">
                    Precio: ${pizza.price}
                </p>

                <button className="btn btn-danger w-100 mt-2">
                    Añadir al carrito
                </button>
                </div>
            </div>
            </div>
        </div>
        </main>
    );
};

export default Pizza;