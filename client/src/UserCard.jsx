import { useState } from "react";
import { useNavigate } from "react-router-dom";
function UserCard({user}) {
	const[moreDetails, setMoreDetails]=useState(false);
	const navigate=useNavigate();
  return (
	<div className='user-card'>
        <div className='user-header'>
          <img src="/user-avatar.png" alt="user"/>
          <div className='user-info'>
          <h3>{user.name}</h3>
          <p>@{user.username}</p>
          </div>
        </div>
        <div className='user-details'>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        </div>
        {moreDetails&&(
		<div className="extra-details">
		<div className='user-section'>
          <h4>Address</h4>
          <p>{user.address.street}, {user.address.suite}</p>
          <p>{user.address.city}, {user.address.zipcode}</p>
        </div>
        <div className='user-section'>
        <h4>Company</h4>
          <p>{user.company.name}</p>
          <p>{user.company.catchPhrase}</p>
          <p>{user.company.bs}</p>
        </div>
		</div>
		)}
		<div className="btn-container">
		<button className="extra-details-btn" onClick={()=>setMoreDetails(!moreDetails)}>
		{moreDetails?"show-less":"more"}</button>
		<button onClick={()=>navigate(`/profile/${user.id}`)}
		className="profile-btn">profile</button>
		</div>
        </div>
  )
}

export default UserCard;