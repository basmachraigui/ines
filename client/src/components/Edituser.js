import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import './Editproduct.css';
import { edituser } from '../JS/userSlice/userSlice';

function Edituser({ el, ping, setping }) {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [edited, setEdited] = useState({
    
    category: el?.category
  });

  const handleSave = () => {
    dispatch(edituser({ id: el?._id, edited }));
    setShow(false);
    alert('user modifié');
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
              <h3>Edit category</h3>
              <button className="close5-btn" onClick={() => setShow(false)}>✕</button>
            </div>

            <div className="dialog5-body">
             
             

              <label>categorie</label>
              <select
                value={edited.category || ''}
                onChange={(e) => setEdited({ ...edited, category: e.target.value })}
              >
                <option value="category ">-- categorie --</option>
                <option value="admin">admin</option>
                <option value="user">Utilisateur</option>
            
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

export default Edituser