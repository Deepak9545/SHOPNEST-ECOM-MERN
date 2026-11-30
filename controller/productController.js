
const product = require("../models/product");

const cloudinary= require("../config/cloudinary");
const getProducts= async(req,res)=>{
    try {
        const products= await product.find();
        res.json(products);
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};
const getProductById= async(req,res)=>{
    try {
        const product=await Product.findById(req.params.id);
        if(product){
            res.json(product);
        } else {
            return res.status(404).json({ message: "Product not found" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};
const createProduct= async(req,res)=>{
    try {
        const {name,description,price,category,stock}= req.body;
        let imageUrl="";
        if(req.file){
            const result= await cloudinary.uploader.upload(req.file.path);
            imageUrl=result.secure_url;
        }
        const product= new Product({
            name,
            description,
            price,
            category,
            stock,
            imageUrl
        });
        const savedProduct= await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};