import React from "react";
import cartIcon from '../assets/carticon-white.svg';
import bannerImage from '../assets/productimages/banner-image.svg'
const BannerComponent: React.FC = () =>{

  return (
    
    <div className="banner max-width-1320">
        <div className="left">
            <div>Collections</div>
            <div>
                you can explore ans shop many differnt collection from various barands here.
            </div>
            <button style={{width:'fit-content', borderRadius:0}}><img src={cartIcon} style={{marginRight:'10px', verticalAlign:'bottom'}}/>Shop Now</button>
        </div>
        <div className="right">
            <img src={bannerImage} height={400} width={400}/>
        </div>
    </div>
  )
}

export default BannerComponent;
