// ITCS333 A7 starter — root component.
// Build your app here (or split into components in src/components/).
// The API base is /api/items (mocked in tests and in dev via src/mocks).
import { useEffect, useState } from 'react';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

async function fetchItems() {
  const res = await fetch('/api/items');
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json();
  return Array.isArray(data) ? data : data.items ?? [];
}

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchItems()
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Could not load items');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  
  async function addItem(name) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error(`Request failed (${res.status})`);
    const created = await res.json().catch(() => null);

    // Refresh the list from the API; make sure the new item is shown
    let list = await fetchItems();
    if (created && created.id !== undefined && !list.some((i) => i.id === created.id)) {
      list = [...list, created];
    }
    setItems(list);
  }

  const selectedItem = items.find((i) => i.id === selectedId);

  return (
    <div>
      <h1>Items</h1>
      {/* TODO: list view, detail view, add-form, loading & error states */}

      {selectedItem ? (
        <ItemDetail item={selectedItem} onBack={() => setSelectedId(null)} />
      ) : (
        <>
          {loading && <p role="status">Loading...</p>}
          {error && <p role="alert">Error: {error}</p>}
          {!loading && !error && (
            <ItemList items={items} onSelect={setSelectedId} />
          )}
          <AddItemForm onAdd={addItem} />
        </>
      )}

    </div>
  );
  
}
