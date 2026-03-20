import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/movies/${id}`)
      .then((res) => {
        setMovie(res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>{movie.title}</h2>
      <p>{movie.abstract}</p>

      <h3>Recensioni</h3>
      {movie.reviews.map((review, index) => (
        <div key={index}>
          <p>
            {review.name} - voto: {review.vote}
          </p>
          <p>{review.text}</p>
        </div>
      ))}
    </div>
  );
}
