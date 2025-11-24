export default async function Page() {
  // simulate slow server work (e.g. fetch)
  await new Promise((r) => setTimeout(r, 3000));

  return (
    <div>
      <h1>About page</h1>
      <p>Content loaded from server.</p>
    </div>
  );
}
