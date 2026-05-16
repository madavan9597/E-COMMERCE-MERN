import { useSelector } from 'react-redux'
import Products from '../components/Products'
import { useGetproductsQuery } from '../slice/productssliceapi'


const Homescreen = () => {

  


const {data:products,error,isLoading} = useGetproductsQuery()

if(isLoading) return <p>Loading...</p>

if(error) return <p>Error:{error.message}</p>


  return (
    <>

    <h2 className='text-5xl my-10'>Products</h2>
       <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-5'>
         {
        products.map((product) => (
            <Products key={product._id} product={product} />
        ))
        }
       </div>
    </>
  )
}

export default Homescreen