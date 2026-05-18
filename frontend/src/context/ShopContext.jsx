import { useState } from 'react';
import { toast } from 'react-toastify';
import { products as staticProducts } from '../assets/assets';
import { ShopContext } from './ShopContextAPI';
import {useNavigate} from 'react-router-dom';
import {createContext, useEffect} from 'react';
import axios from 'axios';

export { ShopContext }

const ShopContextProvider = (props) => {
    const currency = '₹';
    const delivery_charge = 10;
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000'
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false);
    const [products, setProducts] = useState(staticProducts || []);
    const [cartItems, setCartItems] = useState({});

    const addToCart = async (itemId, size) => {
        if (!size) {
            toast.error('Please select a size before adding to cart', {
                position: 'top-center',
                autoClose: 2000
            });
            return;
        }
        let cartData = structuredClone(cartItems);

        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            else {
                cartData[itemId][size] = 1;
            }
        }
        else {
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);
        toast.success('Product added to cart!', {
            position: 'top-center',
            autoClose: 1500
        });
    }

    const updateCartQuantity = (itemId, size, delta) => {
        let cartData = structuredClone(cartItems);

        if (!cartData[itemId] || !cartData[itemId][size]) return;

        cartData[itemId][size] += delta;

        if (cartData[itemId][size] <= 0) {
            delete cartData[itemId][size];
            if (Object.keys(cartData[itemId]).length === 0) {
                delete cartData[itemId];
            }
        }

        setCartItems(cartData);
    }

    const removeFromCart = (itemId, size) => {
        let cartData = structuredClone(cartItems);

        if (!cartData[itemId] || !cartData[itemId][size]) return;

        delete cartData[itemId][size];
        if (Object.keys(cartData[itemId]).length === 0) {
            delete cartData[itemId];
        }

        setCartItems(cartData);
    }

    const clearCart = () => {
        setCartItems({});
    }


    const getProductsData = async () => {
        const mergeProducts = (backendProducts = []) => {
            const backendList = Array.isArray(backendProducts) ? backendProducts : []
            const staticIds = new Set(staticProducts.map((product) => product._id))
            const merged = [
                ...staticProducts,
                ...backendList.filter((product) => !staticIds.has(product._id))
            ]
            return merged.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        }

        try {
            const response = await axios.get(backendUrl + '/api/product/list')
            if (response.data.success && Array.isArray(response.data.products) && response.data.products.length > 0) {
                setProducts(mergeProducts(response.data.products))
            } else {
                console.log('Backend returned no products, using fallback static products.')
                toast.info('Showing default catalog while backend has no products yet.', { autoClose: 2500 })
                setProducts(staticProducts)
            }
        } catch (error) {
            console.log(error);
            toast.error('Unable to load backend products; showing default catalog.', { autoClose: 2500 })
            setProducts(staticProducts)
        }
    }

    useEffect(() => {
        getProductsData()
    }, [])


    const value = {
        products,
        currency,
        delivery_charge,
        search,
        setSearch,
        showSearch,
        setShowSearch,
        cartItems,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        backendUrl
    };

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;