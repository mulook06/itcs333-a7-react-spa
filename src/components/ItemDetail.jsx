export default function ItemDetail({ item, onBack }) {
  const { id, name, ...rest } = item;
  return (
    <section aria-label="Item details">
      <button type="button" onClick={onBack}>
        Back to list
      </button>
      <h2>{name}</h2>
      <ul>
        {Object.entries(rest).map(([key, value]) => (
          <li key={key}>
            {key}: {typeof value === 'object' ? JSON.stringify(value) : String(value)}
          </li>
        ))}
      </ul>
    </section>
  );
}