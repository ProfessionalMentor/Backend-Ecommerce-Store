import mongoose from "mongoose"


const productSchema = new mongoose.Schema({

  id:{
    type:String,
    required: true
  } , 

  title:{
    type: String,
    required:true
  },

  description:{
    type: String,
    required:true
  },

  price:{
    type: Number,
    required: true,
    default:0,
    min:0
  },

  category:{
   type:String,
   required:true
  },

  brand:{
    type:String,
    required: true
  },

  stock:{
    type: Number,
    required:true,
    min:0
  },

  productImage: { // New field for single product image
    type: String,
    default: "https://res.cloudinary.com/your_cloud_name/image/upload/v1/products/default_product_image.png" // Default image
  },
  
  images:[
    {
        type: String
    }
  ],
  
  rating:{
    type: mongoose.Schema.Types.ObjectId ,
    ref:"Rating",
    required:true
    
},

reviews:[{

    userId:{type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
         rating:{
         type:mongoose.Schema.Types.ObjectId ,
         ref:"Rating",
         required:true,
         },
        reviews:{ 
          type:mongoose.Schema.Types.ObjectId,
          ref:"rating",
          },

        createdAt:{
            type:Date,
            default:Date.now
        },
    

}],

},
{
    timestamps:true
}

);

productSchema.index({ title: 'text', description: 'text' }); // Add text index

const product = mongoose.model('Product' , productSchema);

export {product}