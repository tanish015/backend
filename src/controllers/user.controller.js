import {asyncHandler} from "../utils/asyncHandler.js";
import {ApiError} from "../utils/ApiError.js";
import {user} from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const registerUser = asyncHandler(async (req,res)=>{
    // get user detailes from frontend
    //validation - not empty
    // check if user alredy exist
    // check for image and avtar
    // upload them to cloudinary, avtar
    // create user object - create entry in db
    // remove password and refresh token from response
    // check for user creation
    // return res



    const {fullName,email,username,password} = req.body
    console.log("email", email);

    if([fullName,email,username,password].some((field)=>
    field.trim() === "")
    ) {
        throw new ApiError(400,"Full name is required")
    }

    const existedUser = user.findOne({
        $or: [{username},{email}]
    })

    if(existedUser){
        throw new ApiError(409,"User with email or username already exists")
    }  

    const avatarLocalPath = req.files?.avtar[0]?.path;
    const coverImageLocalPath = req.files?.coverImage[0]?.path;
    if(!avatarLocalPath){
        throw new ApiError(400,"Avtar image is required")
    }


    const avtar = await uploadOnCloudinary(avatarLocalPath);
    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    if(!avtar){
        throw new ApiError(400,"Avtar image is required");
    }

    const createdUser = await user.create({
        fullName,
        avtar: avtar.url,
        email,
        coverImage: coverImage?.url || "",
        password,
        username: username.tolowerCase()
    })

    const checkuser  = await user.findById(createdUser._id).select(
        "-password -refreshToken"
    )

    if(!checkuser){
        throw new ApiError(500,"User creation failed")
    }

    return res.status(201).json(
        new ApiResponse(201,checkuser,"User created successfully")
    )

});






export {registerUser}; 
 