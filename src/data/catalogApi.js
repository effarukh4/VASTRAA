// In a production build this would point at a real backend; for this
// project the "API" is served as a static JSON file so the fetch/thunk
// behavior (loading, success, failure) is genuine, without needing keys
// or a hosted backend.
export async function fetchCatalog() {
  const res = await fetch('/products.json');
  if (!res.ok) {
    throw new Error(`Could not load the catalog (status ${res.status})`);
  }
  const data = await res.json();
  // A small artificial delay so the loading state is actually visible,
  // same as it would be against a real network call.
  await new Promise((resolve) => setTimeout(resolve, 500));
  return data;
}

// Images now live locally in /public/images — anything placed there is
// served as-is from the root, e.g. public/images/polo.jpg → /images/polo.jpg
export function imageUrlFor(path) {
  return path;
}
