import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import validator from "validator";
import jwt from 'jsonwebtoken'


    

const createToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET);
}




// Route for user login



const loginUser = async (req, res) => {

    try {

        const {email, password} = req.body;
        const user = await userModel.findOne({email});

        if(!user){
            return res.json({success:false, message:"User not found"});
        }
        
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.json({success:false, message:"Invalid password"});
        }
        
        const token = createToken(user._id);
        return res.json({
            success:true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.log(error);
        return res.json({success:false, message:error.message});
        
    }

}

//Route for user registration 
const registerUser = async(req,res)=>{

   try{
    const {name,email,password} = req.body;

    //checking user already exist or not
    const exist = await userModel.findOne({email});
    if(exist){
        return res.json({success: false, message:"User already exists"});
    }

    //validating email and strong password
    if(!validator.isEmail(email)){
        return res.json({success: false, message:"Please provide valid email"});
    }

     if(password.length<8){
     return res.json({success: false, message:"Please enter a Strong Password"});
 }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
        name,
        email,
        password: hashedPassword
    });

    const user = await newUser.save();
    
    const token = createToken(user._id)

    return res.json({
        success:true,
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    })
 
    

   }catch(error){
    console.log(error);
    res.json({success:false, message:error.message});
    
   }


}


//Route for Admin login
const adminLogin = async(req,res)=>{
    
        try{

            const email = req.body.email?.trim().toLowerCase();
            const password = req.body.password?.trim();
            const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
            const adminPassword = process.env.ADMIN_PASSWORD?.trim();

            console.log('adminLogin payload', {
                email,
                passwordLength: password?.length,
                adminEmail,
                adminPasswordLength: adminPassword?.length,
            });

            if(email !== adminEmail) {
                return res.json({success:false, message:"Invalid admin email"});
            }

            if(password !== adminPassword) {
                return res.json({success:false, message:"Invalid admin password"});
            }

            const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, { expiresIn: '1h' });
            return res.json({success:true, token})

        }catch(error){
            console.log(error);
            return res.json({success:false, message:error.message});
        }

    
}

export {loginUser,registerUser,adminLogin}