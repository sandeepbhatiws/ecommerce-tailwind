import React, { useEffect, useState } from 'react'
import Header from './Common/Header'
import ProductSection from './ProductSection'
import axios from 'axios';

export default function Home() {

  const [menProducts, setMenProducts] = useState([]);
  const [womenProducts, setWomenProducts] = useState([]);

  useEffect(() => {
      axios.get('https://wscubetech.co/ecommerce-api/products.php', {
        params : {
            categories : 'mens-shirts, mens-shoes',
            limit : 8
        }
      })
      .then((result) => {
          setMenProducts(result.data.data);
      })
      .catch(() => {
          
      })
  }, []);

  useEffect(() => {
      axios.get('https://wscubetech.co/ecommerce-api/products.php', {
        params : {
            categories : 'tops, skin-care',
            limit : 8
        }
      })
      .then((result) => {
          setWomenProducts(result.data.data);
      })
      .catch(() => {
          
      })
  }, []);

  return (
    <>
        <ProductSection title="Celebration wear for Men" description="Welcome to Bagtesh Fashion Buy Indian Men's Ethnic suits, Tuxedos, Sherwanis, Nehru jacket, Jodhpurs pants, Blazers, Shirts and much more." products={menProducts}/>

        <ProductSection title="Celebration wear for Women" description="Beautiful collection of Lehenga cholis, Sarees, Salwar suits for engagement, wedding and other ethnic occasions" products={womenProducts}/>
    </>
  )
}
