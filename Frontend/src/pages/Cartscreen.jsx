import { useDispatch, useSelector } from "react-redux"
import { addtocart,removecart } from "../slice/cartslice"
import { Link, useNavigate } from "react-router-dom"
import { MdOutlineDelete } from "react-icons/md";



const Cartscreen = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { cartItem } = useSelector((state) => state.cart)

  const removecarthandler = (id)=>{
    dispatch(removecart(id))
  }

  const checkoutHandler = ()=>{
    navigate("/login?redirect=/Shipping")
  }


  return (
    <div className="container mx-auto px-4 mt-10">
      <h1 className="text text-5xl font-bold mb-10 text-center">Our Cart</h1>

      {cartItem.length === 0 ? (
        <div>
          <h1 className="text text-5xl font-bold mb-10 text-center">No items in the Cart</h1>

        </div>

      )
        : (
          <div className="grid md:grid-cols gap-10 mt-10">
            <div className="md:col-span-1 space-y-5">
              {cartItem.map((item) => (
                <div className="
            grid grid-cols-3 gap-5 items-center">
                  <div className="col-span-1">
                    <Link>
                      <img className="w-full h-[200px] object-cover rounded-md shadow-md " src={item.image} alt={item.name} />
                    </Link>
                  </div>
                  <div className="col-span-2">
                    <div className="card bg-base-200 shadow-md">
                      <div className="card-body">
                        <h2 className="card-title text-lg font-bold text-primary mb-2">
                          {item.name}
                        </h2>
                        <p className="text-gray mb-3">
                          ₹ {item.price}
                        </p>
                        {item.countInStock > 0 && (
                          <div className="flex gap-5 items-center ">
                            <label htmlFor="quantity">Qty: </label>

                            <select className="select select-bordered w-20" value={item.qty} onChange={(e) => dispatch(addtocart({ ...item, qty: Number(e.target.value) }))}>
                              {[...Array(item.countInStock).keys()].map((item) => (
                                <option key={item} value={item + 1}>
                                  {item + 1}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}
                        <button onClick={()=> removecarthandler(item._id)} className="btn btn-error ml-auto btn-circle">
                          <MdOutlineDelete color="red" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              ))}
            </div>


            <div className="md:col-span-1">
              <div className="card bg-base-200 shadow-lg">
                <div className="card-body">
                  <h2 className="card-title text-2xl text-secondary">
                    subtotal(
                    {
                      cartItem.reduce((acc, item) => acc + item.qty, 0)
                    }
                    )
                  </h2>
                  <h2 className="card-title text-2xl text-secondary">
                    Total price ₹:
                    (
                    {
                      cartItem.reduce((acc, item) => acc + item.qty * item.price, 0)
                    }
                    )
                  </h2>
                  <button onClick={checkoutHandler} className="btn btn-success btn-block">proceed to checkOut</button>
                </div>
              </div>

            </div>

          </div>

        )
      }

    </div>
  )
}


export default Cartscreen