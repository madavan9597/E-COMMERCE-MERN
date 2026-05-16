import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Header = () => {

  const { cartItem } = useSelector((state)=> state.cart)




  return (
   <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <Link to="/"className="btn btn-ghost text-xl">ECOM</Link>
  </div>
  <div className="flex-none">
    <ul className="menu menu-horizontal px-1">
      <li><Link to="/cart">
      Cart
      <span>
        {cartItem.length > 0 ? cartItem.length : 0}
      </span>
      </Link>
      </li>
      <li>
        <details>
          <summary>More Settings</summary>
          <ul className="bg-base-100 rounded-t-none p-2">
            <li><a>light</a></li>
            <li><Link to="/login">login</Link></li>
          </ul>
        </details>
      </li>
    </ul>
  </div>
</div>
  )
}

export default Header