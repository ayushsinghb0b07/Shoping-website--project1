import {v2 as cloudinary} from 'cloudinary'
import ProductModel from '../models/productModel.js'

// function for add product
const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestseller } = req.body;
        const image1 = req.files.image1 && req.files.image1[0];
        const image2 = req.files.image2 && req.files.image2[0];
        const image3 = req.files.image3 && req.files.image3[0];
        const image4 = req.files.image4 && req.files.image4[0];

        const normalizedCategory = category?.trim().toLowerCase();
        const normalizedSubCategory = subCategory?.trim().toLowerCase();
        const finalCategory = normalizedCategory === 'men' ? 'Men' : normalizedCategory === 'women' ? 'Women' : normalizedCategory === 'kids' ? 'Kids' : category;
        const finalSubCategory = normalizedSubCategory === 'topwear' ? 'Topwear' : normalizedSubCategory === 'bottomwear' ? 'Bottomwear' : normalizedSubCategory === 'winterwear' ? 'Winterwear' : subCategory;

        const images = [image1, image2, image3, image4].filter(item => item !== undefined)

        let imageUrls = await Promise.all(
            images.map(async (item) => {
                const result = await cloudinary.uploader.upload(item.path, {resource_type: "image"});
                return result.secure_url;
            })
        );

       const productData = {
        name,
        description,
        price: Number(price),
        category: finalCategory,
        subCategory: finalSubCategory,
        sizes: JSON.parse(sizes),
        bestseller: bestseller === "true" ? true : false,
        image: imageUrls,
        date: Date.now()
       }
       console.log(productData);

       const product = new ProductModel(productData);
       await product.save();
       

        res.json({success: true, message: "Product added"})
        
    } catch (error) {
        console.log(error)
        res.json({success: false, message: error.message})
        
    }


   
}

// function for list product
const listProduct = async (req, res) => {
    try {
        console.log('productController.listProduct called, headers:', req.headers && Object.keys(req.headers));
        const products = await ProductModel.find({});
        res.json({success: true, products})
        
    } catch (error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
   
}

// function for remove product
const removeProduct = async (req, res) => {
    try {
        await ProductModel.findByIdAndDelete(req.body.id);
        res.json({success: true, message: "Product removed"})

    } catch (error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
   
}

// function for single product info (admin)
const singleProduct = async (req, res) => {
    try{
        const {productId} = req.body;
        const product = await ProductModel.findById(productId);
        res.json({success: true, product})
    } catch (error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
   
}

// public GET endpoint to fetch a product by id (no auth)
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.findById(id);
        if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
        res.json({ success: true, product });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}

export {addProduct, listProduct, removeProduct, singleProduct, getProductById}
