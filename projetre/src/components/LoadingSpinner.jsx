import './LoadingSpinner.css';

const LoadingSpinner = () => {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p>Chargement des produits...</p>
    </div>
  );
};

export default LoadingSpinner;
