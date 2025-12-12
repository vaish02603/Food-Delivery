import React from 'react'
import {useState, useEffect} from 'react'
import './Orders.css'
import axios from "axios"
import {toast} from "react-toastify"
import {assets} from "../../assets/assets"
//import { updateStatus } from '../../../../Backend/controllers/orderController'

const Orders = ({url}) => {

  const [orders,setOrders] = useState([]);

  const fetchAllOrders = async() =>{
    try {
      const response = await axios.get(url+'/api/order/list');
      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error(response.data.message || "Failed to load orders");
      }
    } catch (err) {
      toast.error("Could not connect to server");
      console.error(err);
    }
  }


  const statusHandler = async (event,orderId) =>{
    try {
      const response = await axios.post(url+'/api/order/status',{
        orderId,
        status: event.target.value,
      })
      if (response.data.success) {
        toast.success("Status updated");
        await fetchAllOrders();
      } else {
        toast.error(response.data.message || "Failed to update status");
      }
    } catch (err) {
      toast.error("Failed to update status");
      console.error(err);
    }
  }

  const confirmPayment = async (orderId) => {
    try {
      const response = await axios.post(url + '/api/order/confirm', { orderId });
      if (response.data.success) {
        toast.success("Payment confirmed");
        await fetchAllOrders();
      } else {
        toast.error(response.data.message || 'Failed to confirm payment');
      }
    } catch (err) {
      toast.error('Failed to confirm payment');
      console.error(err);
    }
  }


  useEffect( () =>{
    fetchAllOrders();
  },[])


  return (
    <div className='order add'>
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.length === 0 && (
          <p>No orders yet.</p>
        )}
        {orders.map((order, index) => {
          return (
            <div key={index} className="order-item">
              <img src={assets.parcel_icon} alt="" />
              <div>
                <p className='order-item-food'>
                  {order.items.map((item, idx) => {
                    if (idx === order.items.length - 1) {
                      return item.name + " x " + item.quantity
                    } else {
                      return item.name + " x " + item.quantity + ", "
                    }
                  })}
                </p>
                <p className='order-item-name'>{order.address.firstName + " " + order.address.lastName}</p>
                <div className='order-item-address'>
                  <p>{order.address.street + ","}</p>
                  <p>{order.address.city + ", " + order.address.state + ", " + order.address.country + ", " + order.address.zipcode}</p>
                </div>
                <p className='order-item-phone'>{order.address.phone}</p>
              </div>
              <p>Items: {order.items.length}</p>
              <p>Rs.{order.amount}</p>
              <p>Payment: {order.payment ? 'Paid' : 'Unpaid'}</p>
              <select onChange={(event) => statusHandler(event, order._id)} value={order.status}>
                <option value="Food Processing">Food Processing</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
              <button disabled={order.payment} onClick={() => confirmPayment(order._id)}>
                {order.payment ? 'Payment Confirmed' : 'Confirm Payment'}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Orders;
