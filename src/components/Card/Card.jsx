import "./Card.css";

function Card({ title, description, image }) {
  const handleClick = () => {
    alert(title);
  };

  return (
    <div className="card">
      <img className="card-image" src={image} alt={title} />
      <div className="card-content">
        <h2 className="card-title">{title}</h2>
        <p className="card-description">{description}</p>
        <button className="card-button" onClick={handleClick}>
          Дізнатися більше
        </button>
      </div>
    </div>
  );
}

export default Card;