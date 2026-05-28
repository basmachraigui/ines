const mongoose=require("mongoose");
const schema=mongoose.Schema;

const productSchema = new schema({
  
  nomproduit:String,
  imageproduit:String,
  description:String,
  prix:Number,
  etat:String,enum: [
 "Neuf",
 "Occasion",
 
 ],
  categorie:String, enum: [
 "PC Portable/Bureau ",
 "Tablette",
 "Accessoires",
 "Imprimante",
 
],

  

});

const Product = mongoose.model('Product', productSchema);
module.exports=Product