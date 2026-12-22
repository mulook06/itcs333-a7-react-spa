export default function ItemDetail({ item, onBack }) {
  const { id, name, ...rest } = item;
  return (
    <section aria-label="Item details">
      <button type="button" onClick={onBack}>
        Back to list
      </button>
      <h2>{name}</h2>
      <dl>
        {Object.entries(rest).map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{typeof value === 'object' ? JSON.stringify(value) : String(value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}