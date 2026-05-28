import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import Tableau from "./Tableau";
import TableauUser from "./TableauUser";
import { getusers } from "../JS/userSlice/userSlice";
import TableauCommande from "./TableauCommande";
import Addproduct from "./Addproduct";

function Dashboard({ ping, setping }) {
  const dispatch = useDispatch();

  const [section, setSection] = useState("users");

  const products = useSelector((state) => state.product.productlist);
  const user = useSelector((state) => state.user.userlist);
   const commande = useSelector((state) => state.commande.commandelist);
   const [text, settext] = useState("")

  useEffect(() => {
    dispatch(getusers());
  }, [dispatch]);
    
  return (
    <div className="dashboard">

      <div className="sidebar2">
        <div className="logo">
          <h2></h2>
          
        </div>

        <button
          className={section === "users" ? "active" : ""}
          onClick={() => setSection("users")}
        >
          Utilisateurs
         
        </button>

        <button
          className={section === "products" ? "active" : ""}
          onClick={() => setSection("products")}
        >
          Produits
        </button>

        <button
          className={section === "commandes" ? "active" : ""}
          onClick={() => setSection("commandes")}
        >
          Commandes
        </button>
      </div>

    
      <div className="content">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>

</div>
        {section === "users" && (
          <div>
    
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
  <h1>Utilisateurs</h1>
  <input  className="search-input" type="text" placeholder="Search users..." onChange={(e)=>settext(e.target.value)} />
</div>
               {user?.filter((el)=>el?.name.toLowerCase().includes(text.toLowerCase())).map((el)=><TableauUser el={el} ping={ping} setping={setping}/>)}
          </div>


        )}

        {section === "products" && (
          <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
            <h1>Produits</h1>
<Addproduct ping={ping} setping={setping}/>


             <input  className="search-input" type="text" placeholder="Search product..." onChange={(e)=>settext(e.target.value)}/>
           </div> 
           {products?.filter((el)=>el?.categorie.toLowerCase().includes(text.toLowerCase())).map((el)=><Tableau el={el} ping={ping} setping={setping}/>)}
          </div>
        )}








        {section === "commandes" && (
          <div>
         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>


            <h1>Commandes</h1>
            <input  className="search-input" type="text" placeholder="Search commande..." onChange={(e)=>settext(e.target.value)}/>

            </div>
            {commande?.filter((el)=>el?.nom.toLowerCase().includes(text.toLowerCase())).map((el)=><TableauCommande el={el} ping={ping} setping={setping}/>)}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;