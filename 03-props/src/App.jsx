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
import Card from './components/Card'
import  './index.css'

const App = () =>{
  return(
    <div className = 'Parent'>
      <Card
      title = 'Purse'
      price = {500}
      img = 'https://in.pinterest.com/pin/732397958191868025/'/>

      <Card 
      title = 'earrings'
      price = {2000}
      img = 'https://in.pinterest.com/pin/874190977678446602/'/>

    </div>
  )
}
export default App