import Hello from "@/app/components/Hello";

export default async function Home() {
  console.log("what's going on?")
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!response.ok) throw new Error("Unable to fetch");
  const albums: { id: number; title: string }[] = await response.json();

  return (
    <>
      <Hello />
      {albums.map((album) => (
        <div key={album.id}>
          <h2>{album.title}</h2>
          <p>ID: {album.id}</p>
        </div>
      ))}
    </>
  );
}
