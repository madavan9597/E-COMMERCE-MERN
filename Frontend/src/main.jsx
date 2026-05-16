import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
    RouterProvider
} from 'react-router-dom'
import Homescreen from './pages/Homescreen.jsx'
import Cartscreen from './pages/Cartscreen.jsx'
import LoginScreen from './pages/LoginScreen.jsx'
import ProductScreen from './pages/ProductScreen.jsx'
import { Provider } from 'react-redux'
import { store } from './store.js'




const router = createBrowserRouter(
    createRoutesFromElements(

        <Route path='/' element={<App />} >
            <Route index={true} path='/' element={<Homescreen />} />
            <Route path='/cart' element={<Cartscreen />} />
            <Route path='/login' element={<LoginScreen />} />
            <Route path='/product/:id' element={<ProductScreen />} />
        </Route>
    )
)

createRoot(document.getElementById('root')).render(
    <Provider store={store}>

        <RouterProvider router={router}>

            <App />

        </RouterProvider>

    </Provider>

)
