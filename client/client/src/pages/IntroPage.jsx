export default function IntroPage({ onNext }) {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to My React + Node App</h1>
      <button onClick={onNext}>Start</button>
    </div>
  );
}
