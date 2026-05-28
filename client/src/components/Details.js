import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { addcommande } from "../JS/commandeSlice";
import "./Details.css";
function Details({ ping, setping }) {
  const user = useSelector((state) => state.user.user);
  const products = useSelector((state) => state.product.productlist);

  const [qte, setqte] = useState(1);
  const [telephone, settelephone] = useState("");
  const [adresse, setadresse] = useState("");

  const params = useParams();
  const dispatch = useDispatch();

  const product = products?.find((el) => el?._id === params.id);

  const handleCommande = () => {
    const newcommande = {
      nom: user?.name,
      prenom: user?.lastname,
      nomproduit: product?.nomproduit,
      imageproduit: product?.imageproduit,
  
      prix: product?.prix,
      total: product?.prix * qte,
      datecommande: new Date(),
      adresseLivraison: adresse,
      telephone: telephone,
    };

    dispatch(addcommande(newcommande));
    setping(!ping);
    alert("Votre commande est enregistrée !");
  };

  return (
    <div className="details">
      <div className="left1">
        <img src={product?.imageproduit} alt="product" />
      </div>

      <div className="right1">
        <h1>{product?.nomproduit}</h1>
        <p>{product?.description}</p>
        

       
        <h5>Prix Total: {product?.prix * qte} TND</h5>

        <h3>Entrer votre numéro de téléphone</h3>
        <input
          type="text"
          value={telephone}
          onChange={(e) => settelephone(e.target.value)}
        />

        <h3>Entrer votre adresse </h3>
        <input
          type="text"
          value={adresse}
          onChange={(e) => setadresse(e.target.value)}
        />

        <button onClick={handleCommande}>
          Commander
        </button>
      </div>
    </div>
  );
}

export default Details;