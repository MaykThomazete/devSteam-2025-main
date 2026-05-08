import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Perfil = () => {
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const dadosSessao = localStorage.getItem("devlogin");
    if (dadosSessao) {
      setUsuario(JSON.parse(dadosSessao));
    } else {
      navigate("/login"); // Se não estiver logado, expulsa para o login
    }
  }, [navigate]);

  if (!usuario) return null;

  return (
    <div className="container py-5 text-white">
      <h2>Minha Conta</h2>
      <hr className="border-secondary" />

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card bg-dark border-secondary p-3">
            <h4>Olá, {usuario.nome}!</h4>
            <p className="text-secondary">{usuario.email}</p>
            <span className="badge bg-info mb-3">
              {usuario.isAdmin ? "Administrador" : "Cliente"}
            </span>
          </div>
        </div>

        <div className="col-md-8">
          <h3>Acesso Rápido</h3>
          <div className="d-grid gap-2 d-md-block">
            {/* Acesso comum para ambos */}
            <button className="btn btn-outline-light me-2">Editar Perfil</button>
            <button className="btn btn-outline-light me-2" onClick={() => navigate("/carrinho")}>
              Ver Carrinho
            </button>

            {/* Acesso EXCLUSIVO para Admin */}
            {usuario.isAdmin && (
              <button className="btn btn-danger mt-2 mt-md-0" onClick={() => navigate("/admin")}>
                <i className="bi bi-shield-lock me-2"></i>
                Painel Administrativo
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perfil;