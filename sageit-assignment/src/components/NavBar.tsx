import React from "react";


const navItems = [ {
    id: '1',
    name:'Jewelry & Accessories'
},
{
    id: '2',
    name:'Clothing & Shoes'
},
{
    id: '3',
    name:'Home & Living'
},
{
    id: '4',
    name:'Wedding & Party'
},
{
    id: '5',
    name:'Toys & Entertainment'
},
{
    id: '6',
    name:'Art & Collectibles'
},
{
    id: '7',
    name:'Craft Supplies & Tools'
}

]
const NavBarComponent: React.FC = () =>{

  return (
    
    <div className="navbar-container max-width-1320">
        {
            navItems.map((item)=>
                <div key={item.id}>
                    {item.name}
                </div>
            )
        }
    </div>
  )
}

export default NavBarComponent;
