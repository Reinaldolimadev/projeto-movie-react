import { Movie } from "@/app/types/movie";
import StarRating from "../StarRating";
import "./index.scss" 

export interface movie {
  movie: Movie;
}

export default function MovieCard(props: movie) {
  const movie = props.movie;
  return (
    <li key={movie.id} className="movie-card">
      <div className="movie-poster">
         {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        
      </div>

      <div className="movie-infos">
        <p className="movie-title">{movie.title}</p>
        <StarRating rating={movie.vote_average} />
        <div className="hidden-content">
          <p className="description">{movie.overview.length > 100 ? `${movie.overview.substring(0, 100)}...`
          : movie.overview
          }
          </p>
          <button className="btn-defaut">
            Ver mais
          </button>
        </div>
      </div>
    </li>
  );
}
