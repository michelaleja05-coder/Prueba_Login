import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ListaRickMorty = () => {
    const [personajes, setPersonajes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("https://rickandmortyapi.com/api/character")
            .then(response => {
                setPersonajes(response.data.results);
            })
            .catch(error => console.log(error));
    }, []);

    return (
        <div className="container mt-4">
            <h2>Personajes de la Serie</h2>
            <table className="table table-striped table-hover mt-3">
                <thead className="table-dark">
                    <tr>
                        <th>Foto</th>
                        <th>Nombre (Clic para ver detalle)</th>
                        <th>Especie</th>
                    </tr>
                </thead>
                <tbody>
                    {personajes.map(p => (
                        <tr key={p.id}>
                            <td>
                                <img src={p.image} alt={p.name} style={{width: '50px', borderRadius: '50%'}} />
                            </td>
                            <td>
                                
                                <button 
                                    className="btn btn-link text-decoration-none fw-bold" 
                                    onClick={() => navigate(`/DetallePersonaje/${p.id}`)}
                                >
                                    {p.name}
                                </button>
                            </td>
                            <td className="align-middle">{p.species}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ListaRickMorty;