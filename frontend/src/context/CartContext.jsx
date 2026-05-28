import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

export const CartContext =
  createContext();

export const useCart = () =>
  useContext(CartContext);

export const CartProvider = ({
  children,
}) => {

  // ✅ LOAD CART FROM LOCALSTORAGE
  const [cart, setCart] = useState(
    JSON.parse(
      localStorage.getItem("cart")
    ) || []
  );

  // ✅ SAVE CART TO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  // ✅ ADD TO CART
  const addToCart = (product) => {

    const exist = cart.find(
      (item) => item._id === product._id
    );

    if (exist) {

      setCart(
        cart.map((item) =>
          item._id === product._id
            ? {
                ...item,
                qty: item.qty + 1,
              }
            : item
        )
      );

    } else {

      setCart([
        ...cart,
        {
          ...product,
          qty: 1,
        },
      ]);
    }
  };

  // ✅ REMOVE FROM CART
  const removeFromCart = (id) => {

    setCart(
      cart.filter(
        (item) => item._id !== id
      )
    );
  };

  // ✅ INCREASE QUANTITY
  const increaseQty = (id) => {

    setCart(
      cart.map((item) =>
        item._id === id
          ? {
              ...item,
              qty: item.qty + 1,
            }
          : item
      )
    );
  };

  // ✅ DECREASE QUANTITY
  const decreaseQty = (id) => {

    setCart(
      cart
        .map((item) =>
          item._id === id
            ? {
                ...item,
                qty: item.qty - 1,
              }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // ✅ CLEAR CART
  const clearCart = () => {
    setCart([]);
  };

  // ✅ TOTAL PRICE
  const total = cart.reduce(
    (acc, item) =>
      acc + item.price * item.qty,
    0
  );

  // ✅ TOTAL ITEMS
  const totalItems = cart.reduce(
    (acc, item) =>
      acc + item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        total,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};