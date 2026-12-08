import './App.css';
import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UserCard from './UserCard';
import Profile from './Profile';
function App(){
  const[userData,setUserData]=useState([]);
  useEffect(()=>{
    const fetchUser=async()=>{
      try{
        const response=await fetch("https://jsonplaceholder.typicode.com/users");
        const data=await response.json(); 
        setUserData(data);
      }catch(err){
        console.log(err);
      }
    };
    fetchUser();
  },[]);
  return(
    <BrowserRouter>
    <Routes>
    <Route path='' element={
    <>
    <h3 className='heading'>Hi! Shio Testing API</h3>
    <div className='user-container'>
    {
      userData.map((user)=>
         <UserCard key={user.id} user={user} />
      )
      }
      </div>
    </>
    }/>
    <Route path='/profile/:id' element={<Profile />} />
    </Routes>
    </BrowserRouter>
  )
}
export default App;