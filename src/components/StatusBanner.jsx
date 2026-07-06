export default function StatusBanner({ message }) {
  if (!message) return null;
  return (
    <div className="results__status">
      <p>{message}</p>
    </div>
  );
}
