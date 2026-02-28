import React, { createContext, useState } from 'react'
import { toast } from 'react-toastify';

const Context = createContext();

export default function CommonContext({ children }) {

  var getCartData = localStorage.getItem('cart_items');
  var getCartData = JSON.parse(getCartData)
  const [cartItems, setCartitems] = useState(getCartData ?? []);

  const addToCart = (productInfo) => {

    var checkCart = cartItems.filter((v, i) => {
      if (v.id == productInfo.id) {
        return v;
      }
    })

    if (checkCart.length == 0) {
      var cartData = {
        id: productInfo.id,
        name: productInfo.name,
        price: productInfo.price,
        description: productInfo.description,
        image: productInfo.image,
        quantity: 1
      }

      var finalCartData = [cartData, ...cartItems];
      setCartitems(finalCartData);

      finalCartData = JSON.stringify(finalCartData);
      localStorage.setItem('cart_items', finalCartData);

      toast.success('Add to Cart Succussfully !');
    } else {
      var finalCart = cartItems.map((v, i) => {
        if (v.id == productInfo.id) {
          v.quantity++;
          return v;
        } else {
          return v;
        }
      })

      var finalCartData = [...finalCart];
      setCartitems(finalCartData);

      finalCartData = JSON.stringify(finalCartData);
      localStorage.setItem('cart_items', finalCartData);

      toast.success('Update Cart Succussfully !');
    }
  }


  const cartUpdate = (id, type) => {

    if (type == 'plus') {
      var finalCart = cartItems.map((v, i) => {
        if (v.id == id) {
          v.quantity++;
          return v;
        } else {
          return v;
        }
      })

      var finalCartData = [...finalCart];
      setCartitems(finalCartData);

      finalCartData = JSON.stringify(finalCartData);
      localStorage.setItem('cart_items', finalCartData);

      toast.success('Update Cart Succussfully !');
    } else {
      var finalCart = cartItems.map((v, i) => {
        if (v.id == id) {
          if (v.quantity > 1) {
            v.quantity--;
            toast.success('Update Cart Succussfully !');
            return v;
          } else {
            return v;
          }
        } else {
          return v;
        }
      })

      var finalCartData = [...finalCart];
      setCartitems(finalCartData);

      finalCartData = JSON.stringify(finalCartData);
      localStorage.setItem('cart_items', finalCartData);


    }
  }


  const cartRemove = (id) => {
    var checkCart = cartItems.filter((v, i) => {
      if (v.id != id) {
        return v;
      }
    })

    var finalCartData = [ ...checkCart];
    setCartitems(finalCartData);

    finalCartData = JSON.stringify(finalCartData);
    localStorage.setItem('cart_items', finalCartData);

    toast.success('Delete Succussfully !');
  }

  var data = { cartItems, setCartitems, addToCart, cartUpdate, cartRemove };

  return (
    <>
      <Context.Provider value={data}>
        {children}
      </Context.Provider>
    </>
  )
}

export { Context };
