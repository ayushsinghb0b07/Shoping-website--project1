import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { backendUrl } from '../App'
import { products as staticProducts } from '@frontend/assets/assets'

const List = ({ token }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(null)
  const [deletedStaticIds, setDeletedStaticIds] = useState([])

  const visibleStaticProducts = useMemo(
    () => staticProducts.filter((product) => !deletedStaticIds.includes(product._id)),
    [deletedStaticIds]
  )

  const allProducts = useMemo(() => [...visibleStaticProducts, ...products], [visibleStaticProducts, products])

  const isBackendProduct = (id) => /^[0-9a-fA-F]{24}$/.test(id)

  const fetchProducts = async () => {
    const authToken = token || localStorage.getItem('token')
    if (!authToken) {
      toast.error('Admin token is missing. Please log in again.')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const response = await axios.get(`${backendUrl}/api/product/list`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
          token: authToken
        }
      })

      if (response.data.success) {
        setProducts(response.data.products || [])
      } else {
        toast.error(response.data.message || 'Failed to load products')
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || error.message || 'Unable to load products')
    } finally {
      setLoading(false)
    }
  }

  const deleteProduct = async (productId) => {
    if (!window.confirm('Delete this product?')) return

    if (!isBackendProduct(productId)) {
      setDeletedStaticIds((prev) => [...prev, productId])
      toast.success('Product removed from the list')
      return
    }

    const authToken = token || localStorage.getItem('token')
    if (!authToken) {
      toast.error('Admin token is missing. Please log in again.')
      return
    }

    try {
      setDeleting(productId)
      const response = await axios.post(
        `${backendUrl}/api/product/remove`,
        { id: productId },
        {
          headers: {
            Authorization: `Bearer ${authToken}`,
            token: authToken
          }
        }
      )

      if (response.data.success) {
        toast.success(response.data.message || 'Product deleted')
        fetchProducts()
      } else {
        toast.error(response.data.message || 'Failed to delete product')
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || error.message || 'Unable to delete product')
    } finally {
      setDeleting(null)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div className='bg-white rounded-lg shadow-sm p-6 min-h-[calc(100vh-4rem)]'>
      <div className='flex items-center justify-between mb-6'>
        <div>
          <h1 className='text-xl font-semibold text-gray-800'>Product List</h1>
          <p className='text-sm text-gray-500'>Manage all products from here</p>
        </div>
        <p className='text-sm text-gray-500'>{allProducts.length} item{allProducts.length === 1 ? '' : 's'}</p>
      </div>

      {loading ? (
        <div className='text-center py-16 text-gray-500'>Loading products...</div>
      ) : allProducts.length === 0 ? (
        <div className='text-center py-16 text-gray-500'>No products found. Add a product first.</div>
      ) : (
        <div className='overflow-x-auto'>
          <table className='min-w-full border-collapse'>
            <thead>
              <tr className='bg-gray-100 text-left text-sm text-gray-600'>
                <th className='px-4 py-3'>Image</th>
                <th className='px-4 py-3'>Name</th>
                <th className='px-4 py-3'>Category</th>
                <th className='px-4 py-3'>Price</th>
                <th className='px-4 py-3'>Sizes</th>
                <th className='px-4 py-3'>Bestseller</th>
                <th className='px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {allProducts.map((product) => (
                <tr key={product._id} className='border-t border-gray-200 hover:bg-gray-50'>
                  <td className='px-4 py-4'>
                    <img
                      className='w-16 h-16 object-cover rounded-md'
                      src={product.image?.[0] || ''}
                      alt={product.name}
                    />
                  </td>
                  <td className='px-4 py-4 text-sm text-gray-700'>{product.name}</td>
                  <td className='px-4 py-4 text-sm text-gray-700'>{product.category}</td>
                  <td className='px-4 py-4 text-sm font-medium text-gray-800'>₹{product.price}</td>
                  <td className='px-4 py-4 text-sm text-gray-700'>{product.sizes?.join(', ')}</td>
                  <td className='px-4 py-4 text-sm'>
                    {product.bestseller ? (
                      <span className='px-2 py-1 rounded-full bg-red-100 text-red-700 text-xs'>Yes</span>
                    ) : (
                      <span className='px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs'>No</span>
                    )}
                  </td>
                  <td className='px-4 py-4'>
                    <button
                      onClick={() => deleteProduct(product._id)}
                      disabled={deleting === product._id}
                      className=' text-red-500  w-8 h-8 flex items-center justify-center text-sm hover:text-red-800 disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                      {deleting === product._id ? '...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default List
