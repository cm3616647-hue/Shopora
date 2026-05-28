import { useContext } from "react";
import axios from "axios";

import { CartContext } from "../context/CartContext";

const Cart = () => {

  const {
    cart,
    setCart,
  } = useContext(CartContext);


  // =======================================
  // ✅ REMOVE PRODUCT
  // =======================================

  const removeFromCart = (id) => {

    const updatedCart =
      cart.filter(
        (item) => item._id !== id
      );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };


  // =======================================
  // ✅ INCREASE QTY
  // =======================================

  const increaseQty = (id) => {

    const updatedCart =
      cart.map((item) =>

        item._id === id
          ? {
              ...item,
              qty: item.qty + 1,
            }
          : item
      );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };


  // =======================================
  // ✅ DECREASE QTY
  // =======================================

  const decreaseQty = (id) => {

    const updatedCart =
      cart.map((item) =>

        item._id === id
          ? {
              ...item,
              qty:
                item.qty > 1
                  ? item.qty - 1
                  : 1,
            }
          : item
      );

    setCart(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };


  // =======================================
  // ✅ CHECKOUT
  // =======================================

  const handleCheckout = async () => {

    try {

      const token =
        localStorage.getItem("token");

      console.log("TOKEN:", token);

      if (!token) {

        alert("Please login first");

        return;
      }

      const res = await axios.post(

        "http://localhost:5000/api/payment/create-checkout-session",

        {
          cart,
        },

        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      console.log(res.data);

      // ✅ REDIRECT TO STRIPE
      window.location.href =
        res.data.url;

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Checkout failed"
      );
    }
  };


  // =======================================
  // ✅ TOTAL
  // =======================================

  const total =
    cart.reduce(
      (acc, item) =>
        acc +
        item.price * item.qty,
      0
    );


  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Your Cart
      </h1>

      {cart.length === 0 ? (

        <div className="bg-white p-6 rounded shadow">
          Cart is empty 😢
        </div>

      ) : (

        <>

          <div className="space-y-4">

            {cart.map((item) => (

              <div
                key={item._id}
                className="bg-white p-4 rounded shadow flex items-center justify-between"
              >

                {/* LEFT */}
                <div className="flex items-center gap-4">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded"
                  />

                  <div>

                    <h2 className="font-bold text-lg">
                      {item.name}
                    </h2>

                    <p className="text-gray-600">
                      ₹{item.price}
                    </p>

                    {/* QTY */}
                    <div className="flex items-center gap-3 mt-2">

                      <button
                        onClick={() =>
                          decreaseQty(item._id)
                        }
                        className="bg-gray-200 px-3 py-1 rounded"
                      >
                        -
                      </button>

                      <span className="font-bold">
                        {item.qty}
                      </span>

                      <button
                        onClick={() =>
                          increaseQty(item._id)
                        }
                        className="bg-gray-200 px-3 py-1 rounded"
                      >
                        +
                      </button>

                    </div>
                  </div>
                </div>


                {/* RIGHT */}
                <div className="flex flex-col items-end gap-3">

                  <p className="font-bold text-lg">
                    ₹
                    {item.price * item.qty}
                  </p>

                  <button
                    onClick={() =>
                      removeFromCart(item._id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))}
          </div>


          {/* TOTAL */}
          <div className="bg-white p-6 rounded shadow mt-6">

            <h2 className="text-2xl font-bold">
              Total: ₹{total}
            </h2>

            <button
              onClick={handleCheckout}
              className="bg-green-600 text-white px-6 py-3 rounded mt-4"
            >
              Checkout
            </button>

          </div>
        </>
      )}
    </div>
  );
};

export default Cart;