import './App.css';
import Home from './pages/Home';
import Course  from './pages/Course';
import OrderBooks  from './pages/OrderBooks';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Admission from './pages/Admission';
import Order from './pages/Order';

function App() {
  return (
 <>
 <BrowserRouter>
 <Routes>
  <Route path='/' element={<Home/>}></Route>
  <Route path='/course' element={<Course/>}></Route>
  <Route path='/admission' element={<Admission/>}></Route>
  <Route path='/OrderBooks' element={<OrderBooks/>}></Route>
  <Route path='/order' element={<Order />}></Route>
 </Routes>
 </BrowserRouter>

 </>
  );
}

export default App;
