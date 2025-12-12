// import React, { useContext , useEffect, useState} from 'react'
// import './MyOrders.css'
// import { StoreContext } from '../../context/StoreContext';
// import axios from "axios"
// import { assets } from '../../assets/assets';

// const MyOrders = () => {

//     const {url,token} = useContext(StoreContext);
//     const [data,setData] = useState([]);

//     const fetchorders = async () =>{
//         const response = await axios.post(url+"api/order/userorders",{},{headers:{token}})
//         setData(response.data.data);
//     }

//     useEffect(() =>{
//         if (token) {
//             fetchorders();
//         }
//     },[token])

//   return (
//     <div className='my-orders'>
//       <h2>My Orders</h2>
//       <div className="container">
//         {data.map((order,index) =>{
//             return (
//                 <div key={index} className="my-orders-order">
//                     <img src={assets.parcel_icon} alt="" />
//                     <p>{order.items.map((item,index) =>{
//                         if (index === order.items.length-1) {
//                             return item.name+" X" +item.quantity
//                         }
//                         else{
//                             return item.name+" X" +item.quantity,", "

//                         }
//                     })}</p>
//                     <p>Rs{order.amount}.00</p>
//                     <p>Items: {order.items.length}</p>
//                     <p><span>&#25cf</span> <b>{order.status}</b> </p>
//                     <button>Track Order</button>
//                 </div>
//             )
//         })}
//       </div>
//     </div>
//   )
// }

// export default MyOrders





import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import { StoreContext } from '../../context/StoreContext';
import axios from "axios";
import { assets } from '../../assets/assets';

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await axios.post(url + "/api/order/userorders", {}, {
        headers: { token }
      });
      setData(response.data.data || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      {loading ? (
        <p>Loading orders...</p>
      ) : data.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <div className="container">
          {data.map((order, index) => (
            <div key={index} className="my-orders-order">
              <img src={assets.parcel_icon} alt="Parcel Icon" />
              <p>
                {order.items.map((item, i) => (
                  <span key={i}>
                    {item.name} x{item.quantity}
                    {i < order.items.length - 1 && ', '}
                  </span>
                ))}
              </p>
              <p>Rs {order.amount}.00</p>
              <p>Items: {order.items.length}</p>
              <p>
                <span style={{ color: order.status === "Delivered" ? "green" : "orange" }}>
                  &#9679;
                </span>{" "}
                <b>{order.status}</b>
              </p>
              <button>Track Order</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
