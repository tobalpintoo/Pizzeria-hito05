import React, { useEffect, useState } from 'react';
import Header from '../components/Header'
import CardPizza from '../components/CardPizza'
import { pizzas as pizzasData } from '../assets/utils/pizzas'


const Home = () => {
    const [pizzas, setPizzas] = useState([]);

    useEffect(() => {
        setPizzas(pizzasData);
    }, []);

    return (
        <>
            <Header/>
            <main className='container'>
                <section className='row'>
                    {pizzas.map((pizza) => (
                        <article key={pizza.id} className="col-12 col-sm-12 col-md-6 col-lg-4 col-xl-4 my-4">
                            <CardPizza img={pizza.img} name={pizza.name} ingredients={pizza.ingredients} price={pizza.price}/>
                        </article>
                    ))}
                </section>
            </main>
        </>
    )
}

export default Home