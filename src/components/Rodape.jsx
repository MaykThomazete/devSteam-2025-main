import React from "react";

const Rodape = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        
        {/*O copyright*/}
        <div className="d-flex align-items-center mb-3 mb-md-0">
          <i className="bi bi-controller fs-2 me-2"></i>
          <span className="fw-bold">DevSteam / Feito por Mayk </span>
        </div>

        {/*A rede social*/}
        <div className="d-flex gap-4">
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-instagram fs-4" role="button"></i>
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-facebook fs-4" role="button"></i>
          </a>
          <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-twitter-x fs-4" role="button"></i>
          </a>
          <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-youtube fs-4" role="button"></i>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Rodape;