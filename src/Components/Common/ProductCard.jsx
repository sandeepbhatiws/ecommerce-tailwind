import React, { useContext, useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify';
import { Context } from '../../Context API/CommonContext';

export default function ProductCard({data, cartItems, setCartitems}) {

    const { addToCart } = useContext(Context);

    return (
        <>
            <div class="group relative border border-gray-300">
                <img src={data.image} alt="Front of men&#039;s Basic Tee in black." class="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80" />
                <div class="flex justify-between p-3">
                    <div>
                        <h3 class="text-sm text-gray-700">
                            <Link to={`/product-details/${data.id}`}>
                                { data.name }
                            </Link>
                        </h3>
                        <p class="mt-1 text-sm text-gray-500">{data.category_name}</p>
                    </div>
                    <p class="text-sm font-medium text-gray-900">${data.price}</p>
                </div>
                <div onClick={ () => addToCart(data) } class="ml-3 cursor-pointer text-white text-center bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Add to Cart</div>
            </div>
        </>
    )
}
