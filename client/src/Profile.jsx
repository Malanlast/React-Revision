import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Profile() {
	const {id}=useParams();
	const[userData, setUserData]=useState(null);
	const navigate=useNavigate();
	useEffect(()=>{
		const fetchUser=async()=>{
			const response=await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
			const data=await response.json();
			setUserData(data);
		};
		fetchUser();
	},[id]);
	if(!userData)return<h3>Loading...</h3>
  return (
	<>
	<h1 className="heading">Profile</h1>
	<div style={{display:"flex",justifyContent:"center",marginTop:"2rem"}}>
	<div className="card" style={{width: "18rem"}}>
	<div className="card-body">
		<img src="/user-avatar.png" className="card-img" alt="user"/>
		<h5 className="mt-2 mb-0">{userData.name}</h5>
		<small className="fg-3">@{userData.username}</small>
		<p className="card-text fg-2"><strong>website:</strong> {userData.website}</p>
		<p className="card-text fg-2"><strong>company:</strong> {userData.company.name}</p>
		<p className="card-text fg-2"><strong>city:</strong> {userData.address.city}</p>
	</div>
	<button onClick={()=>navigate("/")} style={{width:"50%",marginBottom:"10px"}} className="btn-outline theme-primary m-auto">go back</button>
	</div>
	</div>
	</>
  )
}
export default Profile;