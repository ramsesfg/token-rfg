import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Private = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Verificar si hay un token al cargar el componente
        const verifyToken = async () => {
            const token = sessionStorage.getItem('token');

            if (!token) {
                // No hay token, redirigir al login
                navigate('/login');
                return;
            }

            try {
                const backendUrl = import.meta.env.VITE_BACKEND_URL;
                // Verificar el token con el backend
                const response = await fetch(backendUrl + '/api/verify', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });

                if (response.ok) {
                    const data = await response.json();
                    setUser(data.user);
                } else {
                    // Token inválido, limpiar y redirigir
                    sessionStorage.removeItem('token');
                    sessionStorage.removeItem('user');
                    navigate('/login');
                }
            } catch (err) {
                console.error('Error verificando token:', err);
                sessionStorage.removeItem('token');
                sessionStorage.removeItem('user');
                navigate('/login');
            } finally {
                setLoading(false);
            }
        };

        verifyToken();
    }, [navigate]);

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card">
                        <div className="card-body">
                            <h2 className="card-title text-center mb-4">
                                🔒 Área Privada
                            </h2>
                            
                            <div className="alert alert-success" role="alert">
                                <h4 className="alert-heading">¡Bienvenido!</h4>
                                <p>
                                    Has accedido exitosamente al área privada.
                                    Solo los usuarios autenticados pueden ver este contenido.
                                </p>
                                <hr />
                                <p className="mb-0">
                                    Usuario: <strong>{user?.email}</strong>
                                </p>
                            </div>

                            <div className="mt-4">
                                <h5>Información de tu sesión:</h5>
                                <ul className="list-group">
                                    <li className="list-group-item">
                                        <strong>Email:</strong> {user?.email}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>ID de usuario:</strong> {user?.id}
                                    </li>
                                    <li className="list-group-item">
                                        <strong>Estado:</strong>{' '}
                                        <span className="badge bg-success">Autenticado</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="mt-4 text-center">
                                <p className="text-muted">
                                    Este es un ejemplo de contenido protegido que solo
                                    pueden ver los usuarios autenticados.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};