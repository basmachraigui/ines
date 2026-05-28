import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { editproduct } from '../JS/productslice';
import './Editproduct.css';

function Editproduct({ el, ping, setping }) {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [edited, setEdited] = useState({
    imageproduit: el?.imageproduit,
    nomproduit: el?.nomproduit,
    description: el?.description,
    prix: el?.prix,
    etat: el?.etat,
    categorie: el?.categorie,
    
  });

  const handleSave = () => {
    dispatch(editproduct({ id: el?._id, edited }));
    setShow(false);
    alert('Votre produit est bien modifié');
    setping(!ping);
  };

  return (
    <>
      <button className="edit5-btn" onClick={() => setShow(true)}>
        Modifier
      </button>

      {show && (
        <div className="overlay5" onClick={() => setShow(false)}>
          <div className="dialog5" onClick={(e) => e.stopPropagation()}>
            <div className="dialog5-header">
              <h3>Edit Product</h3>
              <button className="close5-btn" onClick={() => setShow(false)}>✕</button>
            </div>

            <div className="dialog5-body">
              <label>Image URL</label>
              <input
                type="text"
                value={edited.imageproduit || ''}
                onChange={(e) => setEdited({ ...edited, imageproduit: e.target.value })}
              />

              <label>Nom produit</label>
              <input
                type="text"
                value={edited.nomproduit || ''}
                onChange={(e) => setEdited({ ...edited, nomproduit: e.target.value })}
              />

              <label>Description</label>
              <input
                type="text"
                value={edited.description || ''}
                onChange={(e) => setEdited({ ...edited, description: e.target.value })}
              />

              <label>Prix</label>
              <input
                type="text"
                value={edited.prix || ''}
                onChange={(e) => setEdited({ ...edited, prix: e.target.value })}
              />



               <label>etat</label>
              <select
                value={edited.categorie || ''}
                onChange={(e) => setEdited({ ...edited, etat: e.target.value })}
              >
                <option value="">-- etat --</option>
                <option value="Neuf">Neuf</option>
                <option value="Occasion">Occasion</option>
                
              </select>

              <label>Catégorie</label>
              <select
                value={edited.categorie || ''}
                onChange={(e) => setEdited({ ...edited, categorie: e.target.value })}
              >
                <option value="">-- Catégorie --</option>
                <option value="PC Portable/Bureau">PC Portable/Bureau </option>
                <option value="Tablette">Tablette</option>
                <option value="Accessoires">Accessoires</option>
                <option value="Imprimante">Imprimante</option>
              
              </select>

           
            </div>

            <div className="dialog5-footer">
              <button className="cancel5-btn" onClick={() => setShow(false)}>Annuler</button>
              <button className="save5-btn" onClick={handleSave}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Editproduct;