import "./Main.css";
import Card from "../Card/Card";

function Main({ cards }) {
  return (
    <main className="main">
      <h1 className="main-title">Галерея карток</h1>
      <p className="main-subtitle">
        Приклад передачі пропсів і рендеру списку через map()
      </p>

      <div className="cards-grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
          />
        ))}
      </div>
    </main>
  );
}

export default Main;