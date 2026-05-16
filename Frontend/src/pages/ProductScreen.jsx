import { Link, useParams } from "react-router-dom"
import products from "../../products"
import Products from "../components/Products"
import Rating from "../components/Rating"
import { useGetproductsdeatilQuery } from "../slice/productssliceapi"
import { addtocart } from "../slice/cartslice"
import { useState } from "react"
import { useDispatch,useSelector } from "react-redux"

const ProductScreen = () => {

  const { id: productId } = useParams()
  const [qty,setqty] = useState(1)
  const dispatch = useDispatch()

 const {data:product,error,isLoading}=useGetproductsdeatilQuery(productId)

const addtocarthandler = ()=>{
  dispatch(addtocart({...product,qty}))
}



 if(isLoading)  return 
 <span className="loading loading-bars loading-xs">wait pandra otha</span>

 if(error) return <p>ERROR:{error.message}</p> 

  return (
   <div>
  <Link to="/" className="btn btn-light my-5">
    Go Back
  </Link>

  <div className="grid md:grid-cols-2 gap-10 items-start">
    
    <div>
      <img
        className="w-full rounded-lg shadow-lg"
        src={product.image}
        alt={product.name}
      />
    </div>

    <div className="card bg-base-100 shadow-xl">
      <div className="card-body space-y-4">
        
        <h2 className="text-3xl font-bold">
          {product.name}
        </h2>

        <p className="text-lg text-gray-600">
          {product.description}
        </p>

        <p className="text-2xl font-semibold">
          ₹{product.price}
        </p>

        <div>
          <Rating value={product.rating} text={product.numReviews} />
        </div>

        <p className="font-medium">
          {product.countInStock > 0 ? "In Stock" : "Out of Stock"}
        </p>

        {product.countInStock > 0 && (
          <div>
            <h4 className="mb-2 font-semibold text-lg">
              Quantity
            </h4>

            <select className="select select-bordered w-full max-w-xs" onChange={(e)=> setqty(Number(e.target.value))}>
              {[...Array(product.countInStock).keys()].map((item) => (
                <option key={item} value={item + 1}>
                  {item + 1}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="pt-4">
          <button onClick={addtocarthandler}
            disabled={product.countInStock === 0}
            className="btn btn-secondary w-full"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>

  </div>
</div>


  )
}

export default ProductScreen