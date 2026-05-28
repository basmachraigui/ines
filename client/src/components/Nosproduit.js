import React, { useState } from "react";
import "./Nosproduit.css";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";

function Nosproduit({ ping, setping }) {
  const products = useSelector((state) => state.product.productlist);

  const [categorie, setcategorie] = useState("all");

  return (
    <div className="products-page">

      <div className="sidebar">
        <h2>CATÉGORIES</h2>

        <ul>
          <li
            className={categorie == "all" ? "active" : ""}
            onClick={() => setcategorie("all")}
          >
            Tous
          </li>

          <li
            className={categorie == "PC Portable/Bureau" ? "active" : ""}
            onClick={() => setcategorie("PC Portable/Bureau")}
          >
            PC Portable/Bureau 
          </li>

          <li
            className={categorie == "Tablette" ? "active" : ""}
            onClick={() => setcategorie("Tablette")}
          >
            Tablette
          </li>

          <li
            className={categorie == "Accessoires" ? "active" : ""}
            onClick={() => setcategorie("Accessoires")}
          >
            Accessoires
          </li>

          <li
            className={categorie == "Imprimante" ? "active" : ""}
            onClick={() => setcategorie("Imprimante")}
          >
            Imprimante
          </li>

        
        </ul>
      </div>

      <div className="products-list">
        {(categorie == "all"
          ? products
          : products?.filter((el) => el.categorie == categorie)
        )?.map((el) => (
          <ProductCard el={el} ping={ping} setping={setping} />
        ))}
      </div>

    </div>
  );
}

export default Nosproduit;