import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();


  // Fetch orders from db.json
  
     useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }

    fetch(`http://localhost:3001/orders?userEmail=${user.email}`)
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err));
  }, [user]);

  const placeOrder = async (
  cartItems,
  subtotal,
  discount,
  finalTotal,
  couponCode
) => {
  const newOrder = {
    userEmail: user?.email,
    items: cartItems,
    subtotal,
    discount,
    total: finalTotal,
    coupon: couponCode || null,
    status: "Placed",
    date: new Date().toLocaleString(),
  };

  try {
    const response = await fetch("http://localhost:3001/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newOrder),
    });

    const savedOrder = await response.json();
    setOrders((prev) => [savedOrder, ...prev]);

  } catch (error) {
    console.error("Error saving order:", error);
  }
};

  return (
    <OrderContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => useContext(OrderContext);
   