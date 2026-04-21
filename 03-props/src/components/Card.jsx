// 🎯 Task:

// Create a Product Card

// 👉 Props:
// title
// price
// image
// 👉 Output:
// Show image
// Show title
// Show price
// Add button: "Buy Now"
import React from 'react'
const Card = ({title,price,img}) =>{
    return(
        <div className = 'card'>
            <img src = {img} alt = 'profile'></img>
            <h2>{title}</h2>
            <h3>{price}</h3>

            <button>Buy Now</button>
        
        </div>
    )
}
export default Card