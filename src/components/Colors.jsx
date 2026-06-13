export default function Colors() {
  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <ul>
      {colors.map((color, index) => (
        <li key={index}>{color}</li>
      ))}
    </ul>
  );
}