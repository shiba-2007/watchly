import Navbar from "../components/Navbar";
import { useOrders } from "../context/OrderContext";

function Order() {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 pt-28 text-white flex justify-center items-center">
        <p>No orders yet </p>
      </div>
    );
  }

  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-gray-900 pt-28 px-6 text-white">
      <h1 className="text-2xl font-bold mb-6 text-center">My Orders</h1>

      <div className="max-w-4xl mx-auto space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white text-black p-6 rounded-xl shadow"
          >
            <div className="flex justify-between mb-3">
              <p className="font-semibold">Order #{order.id}</p>
              <span className="text-green-600 font-semibold">
                {order.status}
              </span>
            </div>

            {order.items?.map((item) => (
              <div key={item.id} className="flex gap-4 mb-2 items-center">
                <img src={item.image} className="w-12 h-12 object-contain" />
                <p>
                  {item.title} × {item.quantity}
                </p>
              </div>
            ))}

            <p className="font-bold mt-3">Total: ₹{order.total}</p>
            <p className="text-sm text-gray-500">{order.date}</p>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}

export default Order;
