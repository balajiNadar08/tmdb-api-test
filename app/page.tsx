export default async function Home() {
  const res = await fetch(
    "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
    {
      headers: {
        Authorization: `Bearer ${process.env.API_READ_ACCESS_TOKEN}`,
        accept: "application/json",
      },
      cache: "no-store"
    }
  );

  const data = await res.json();

  return (
    <div>
      <h1>Popular Movies</h1>
      <ul>
        {data.results.slice(0, 10).map((movie: any) => (
          <li key={movie.id}>{movie.title}</li>
        ))}
      </ul>
    </div>
  );
}
