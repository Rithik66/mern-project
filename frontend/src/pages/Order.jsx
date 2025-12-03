import React, { useEffect, useState } from 'react';
import MyNavbar from '../Component/Navbar';
import { getorderbooks, deleteOrderBook } from '../api/Api';
import '../App.css'

export default function Order() {
  const [orderBooks, setOrderBooks] = useState([]);

  const fetchData = async () => {
    try {
      const data = await getorderbooks();
      console.log("check the order data", data.data);
      setOrderBooks(data.data);
    } catch (error) {
      console.log("error:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelet = async (orderBookId) => {
    try {
      console.log("id", orderBookId)
      const result = await deleteOrderBook(orderBookId)
      fetchData();
      console.log("check result", result)
    }
    catch (error) {
      console.log('error', error)
    }
  }

  return (
    <div>
      <MyNavbar />

      <div className="order-header">
        <h1>Your Book Orders</h1>
        <p>Here is a detailed list of all the books you have ordered. You can track prices, quantities, and totals in one place.</p>
      </div>

      <div className="tables">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th scope="col">No.</th>
              <th scope="col">Name of Book</th>
              <th scope="col">Price (₹)</th>
              <th scope="col">Quantity</th>
              <th scope="col">Total Price (₹)</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {orderBooks.map((val, index) => (
              <tr key={index}>
                <th scope="row">{index + 1}</th>
                <td>{val.bookName}</td>
                <td>{val.price}</td>
                <td>{val.qun}</td>
                <td>{val.price * val.qun}</td>
                <td><button className="btn-delete" onClick={() => handleDelet(val._id)}>Delete</button></td>
              </tr>
            ))}
            <tr className="table-total">
              <td colSpan="4" className="text-end"><strong></strong></td>
              <td colSpan="1" className='text-center'>
                <strong>
                  Total Books Price ₹{orderBooks.reduce((total, item) => total + item.price * item.qun, 0)}
                </strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
