import React, { useContext, useState } from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart_icon.png'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'

const Navbar = () => {
    const [menu, setMenu] = useState("shop");
    const { getTotalCartItems } = useContext(ShopContext)

    return (
        <div className='navbar'>
            <div className='nav-container'>
                <div className='nav-logo'>
                    <img src={logo} alt="StepStyle Logo" className='logo' />
                    <p>STEPSTYLE</p>
                </div>
                
                <ul className='nav-menu'>
                    <li onClick={()=>{setMenu("shop")}}>
                        <Link to={'/'} className={menu==="shop"?"active":""}>
                            Shop
                        </Link>
                    </li>
                    <li onClick={()=>{setMenu("mens")}}>
                        <Link to={'/mens'} className={menu==="mens"?"active":""}>
                            Men
                        </Link>
                    </li>
                    <li onClick={()=>{setMenu("womens")}}>
                        <Link to={'/womens'} className={menu==="womens"?"active":""}>
                            Women
                        </Link>
                    </li>
                </ul>
                
                <div className='nav-login-cart'>
                    {localStorage.getItem('auth-token') ? 
                        <button className='logout-btn' onClick={()=>{
                            localStorage.removeItem('auth-token');
                            window.location.replace('/')
                        }}>
                            Logout
                        </button> 
                        : 
                        <Link to={'/login'}>
                            <button className='login-btn'>Login</button>
                        </Link>
                    }
                    
                    <Link to={'/cart'} className='cart-link'>
                        <img src={cart_icon} alt="Shopping Cart" className='cart-icon' />
                        <div className='nav-cart-count'>{getTotalCartItems()}</div>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Navbar