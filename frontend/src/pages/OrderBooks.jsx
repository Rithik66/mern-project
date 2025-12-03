import React, { useEffect, useState } from 'react'
import MyNavbar from '../Component/Navbar'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { getBookList, orderbooks } from '../api/Api';
import bookImage from '../images/bio.jpg'
import {useNavigate}  from 'react-router-dom'

export default function Student() {

  const [orderBooks, setOrderBooks] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getBookList();
        console.log("check the order data", data.data);
        setOrderBooks(data.data)
      } catch (error) {
        console.log("error:", error);
      }
    };

    fetchData();
  }, []);

  const handleOrderBooks = async (bookName, price, qun) => {
    try{
      console.log('check the value', bookName, price, qun)
      let params = {
        bookName,
        price,
        qun
      }
  
      let result = await orderbooks(params)
      navigate('/order')
      console.log("=====params", result)
    }
    catch(error){
      console.log("check the error ",error)
    }
  }

  return (
    <div>
      <MyNavbar />
      <div className="text-center">
        <h2 className='mt-5'>Our Book Collection</h2>
        <p>Browse through our carefully curated list of books. Click "Order" to get your favorite one instantly!</p>
      </div>
      <div className="book mt-5">
        {orderBooks.map((val, index) => (
          <Card key={index} style={{ width: '18rem' }}>
            <Card.Img variant="top" src={bookImage} />
            <Card.Body>
              <div className="book_inside">
                <div className="name_book">
                  <Card.Title>{val.bookName}</Card.Title>
                </div>
                <div className="name_price">
                  <Card.Title>RS: {val.price}</Card.Title>
                </div>
              </div>

              <Card.Text>{val.des}</Card.Text>

              <Button
                variant="primary"
                onClick={() => handleOrderBooks(val.bookName, val.price, val.des)}
              >
                Order
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>


    </div>
  )
}
