import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const DetalleRickMorty = () => {
    const { id } = useParams();
    const [personaje, setPersonaje] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`https://rickandmortyapi.com/api/character/${id}`)
            .then(response => setPersonaje(response.data))
            .catch(error => console.log(error));
    }, [id]);

    if (!personaje) return <div className="container mt-5">Cargando datos del héroe...</div>;

    return (
        <div className="container mt-5">
            <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>Volver</button>
            <div className="card shadow" style={{width: '18rem'}}>
                <img src={personaje.image} className="card-img-top" alt={personaje.name} />
                <div className="card-body">
                    <h3 className="card-title">{personaje.name}</h3>
                    <p className="card-text">
                        <strong>Estatus:</strong> {personaje.status}<br/>
                        <strong>Especie:</strong> {personaje.species}<br/>
                        <strong>Género:</strong> {personaje.gender}<br/>
                        <strong>Origen:</strong> {personaje.origin.name}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DetalleRickMorty;