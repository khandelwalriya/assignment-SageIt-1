import React from "react";
import searchIcon from '../assets/searchicon.svg'
import logoImg from '../assets/logo.svg';
import accountIcon from '../assets/accounticon.svg';
import cartIcon from '../assets/carticon.svg';
import NavBarComponent from './NavBar';
import BannerComponent from './Banner';
const HeaderComponent: React.FC = () =>{

  return (
    <div className="top-section">
        <div className="headerContainer max-width-1320">
            <div className="left">
                <img src={searchIcon} className="search-icon "/>
            </div>
            <div className="center"> 
                <img src={logoImg}/>
            </div>
            
            <div className="right">
                <div>
                    <img src={accountIcon}/>
                    <span className="text-content">Account</span>
                </div>
                <div>
                    <img src={cartIcon}/>
                    <span className="text-content">Shopping</span>
                </div>
            </div>
        </div>
        <NavBarComponent/>
        <BannerComponent/>
    </div>
    
      
   
  )
}

export default HeaderComponent;
