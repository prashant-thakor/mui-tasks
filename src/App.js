import Card from "./components/Card";

function App() {
  const data = [
    {
      image: "https://via.placeholder.com/250",
      title: "Card 1",
      description: "This is first card"
    },
    {
      image: "https://via.placeholder.com/250",
      title: "Card 2",
      description: "This is second card"
    },
    {
      image: "https://via.placeholder.com/250",
      title: "Card 3",
      description: "This is third card"
    }
  ];

  return (
    <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
      {data.map((item, index) => (
        <Card
          key={index}
          image={item.image}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
}

export default App;