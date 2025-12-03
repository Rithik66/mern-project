import axios  from "axios";

let API = axios.create({
    baseURL: 'http://localhost:2000/api'
})

export const orderbooks = (data)=>{
   const result =  API.post('/order/book' , data)
   return result
}
export const addmissionUser = (data)=>{
   const result =  API.post('/admission/user' , data)
   return result
}

export const getorderbooks = async () => {
    const response = await API.get('/order/getAllbook' );
    return response.data; 
};
export const getBookList = async () => {
    const response = await API.get('/books/getbooklist' );
    return response.data; 
};
export const deleteOrderBook = async (orderBookId) => {
     const response = await API.delete(`/order/deleteorders/${orderBookId}`);
    return response; 
};

