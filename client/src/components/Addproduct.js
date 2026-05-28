import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { addproduct } from '../JS/productslice';
import { useDispatch } from 'react-redux';
import './Addproduct.css';

function Addproduct({ping, setping}) {
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [newproduct, setnewproduct] = useState({
    imageproduit: "",
    nomproduit: "",
    description: "",
    prix: 0,
    categorie: "all",
    etat: "",
    
  })

  return (
    <div>
      <Button variant="primary" onClick={handleShow}>
        Ajouter produit
      </Button>

      <Offcanvas show={show} onHide={handleClose} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Ajouter produit</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Image produit</Form.Label>
              <Form.Control type="text" placeholder="Enter img product"
                onChange={(e) => setnewproduct({...newproduct, imageproduit: e.target.value})} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Nom produit</Form.Label>
              <Form.Control type="text" placeholder="Enter name product"
                onChange={(e) => setnewproduct({...newproduct, nomproduit: e.target.value})} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control type="text" placeholder="Enter description product"
                onChange={(e) => setnewproduct({...newproduct, description: e.target.value})} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Prix</Form.Label>
              <Form.Control type="text" placeholder="Enter price product"
                onChange={(e) => setnewproduct({...newproduct, prix: e.target.value})} />
            </Form.Group>

             <Form.Group className="mb-3">
              <Form.Select aria-label="categorie"
                onChange={(e) => setnewproduct({...newproduct, etat: e.target.value})}>
                <option>Etat</option>
                <option value="Neuf">Neuf</option>
                <option value="Occasion">Occasion</option>
               
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Select aria-label="categorie"
                onChange={(e) => setnewproduct({...newproduct, categorie: e.target.value})}>
                <option>categorie</option>
                <option value="PC Portable/Bureau">PC Portable/Bureau </option>
                <option value="Tablette">Tablette</option>
                <option value="Accessoires">Accessoires</option>
                <option value="Imprimante">Imprimante</option>
              </Form.Select>
            </Form.Group>

           
     

            <Form.Group className="mb-3">
              <Form.Check type="checkbox" label="Check me out" />
            </Form.Group>

            <div className="d-flex gap-2">
              <Button variant="secondary" onClick={handleClose}>
                Fermer
              </Button>
              <Button variant="primary" onClick={() => {
                dispatch(addproduct(newproduct));
                handleClose();
                alert("votre produit est bien enregistrée");
                setping(!ping);
              }}>
                Ajouter produit
              </Button>
            </div>
          </Form>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  )
}

export default Addproduct