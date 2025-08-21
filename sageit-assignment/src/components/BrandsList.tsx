import React from "react";
import travelLookbookLogo from '../assets/productimages/brand-2.svg';
import graphicStudioLogo from '../assets/productimages/brand-4.svg';
import brand1 from '../assets/productimages/brand1.svg';
import brand5 from '../assets/productimages/brand5.svg';

const brands = [ {
    id: '1',
    name:'Graphic Studio',
    logo:graphicStudioLogo
},
{
    id: '2',
     name:'art director',
    logo:brand1
},
{
    id: '3',
    name:'golden Studio',
    logo:brand5
},
{
    id: '4',
     name:'furniture design',
    logo:brand1
},
{
    id: '5',
     name:'travel lookbook',
    logo:travelLookbookLogo
},

]
const BrandsListComponent: React.FC = () =>{

  return (
    
    <div className="brandlist-container max-width-1320">
        {
            brands.map((brand)=>
                <div key={brand.id}>
                    <img src ={brand.logo} />
                </div>
            )
        }
    </div>
  )
}

export default BrandsListComponent;
