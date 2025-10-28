import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="jumbotron text-center p-5 bg-light rounded">
                        <h1 className="display-4">🔐 Sistema de Autenticación JWT</h1>
                        <p className="lead mt-4">
                            Aplicación web con autenticación segura usando JWT,
                            Flask y React.js
                        </p>
                        <hr className="my-4" />
                        <p>
                            Regístrate para crear una cuenta o inicia sesión si ya tienes una.
                        </p>
                        <div className="mt-4">
                            <Link to="/signup" className="btn btn-primary btn-lg me-3">
                                Registrarse
                            </Link>
                            <Link to="/login" className="btn btn-outline-primary btn-lg">
                                Iniciar Sesión
                            </Link>
                        </div>
                    </div>

                    <div className="row mt-5">
                        <div className="col-md-4 mb-3">
                            <div className="card h-100">
                                <div className="card-body text-center">
                                    <h3>🔒</h3>
                                    <h5 className="card-title">Seguro</h5>
                                    <p className="card-text">
                                        Autenticación con tokens JWT para proteger tus datos
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-3">
                            <div className="card h-100">
                                <div className="card-body text-center">
                                    <h3>⚡</h3>
                                    <h5 className="card-title">Rápido</h5>
                                    <p className="card-text">
                                        Backend con Flask y frontend con React para máxima velocidad
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-3">
                            <div className="card h-100">
                                <div className="card-body text-center">
                                    <h3>✨</h3>
                                    <h5 className="card-title">Moderno</h5>
                                    <p className="card-text">
                                        Tecnologías actuales y mejores prácticas de desarrollo
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};