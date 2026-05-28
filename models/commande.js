const mongoose=require("mongoose");
const schema=mongoose.Schema;

const commandeSchema = new schema({

nom: String,
prenom: String,
nomproduit:String,
imageproduit:String,
prix: Number,
total: Number,
datecommande:String,
statut:{
    type: String,
  
    default: "En attente"
  },
  adresseLivraison: String,

  telephone: String,

  modePaiement: {
    type: String,
  
    default: "Cash"
  }


 });







const Commande = mongoose.model("Commande", commandeSchema);
module.exports = Commande;
