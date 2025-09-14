import axios from "axios";
import type { Movie } from "../types/movie";
import toast from "react-hot-toast";

interface ResponseParams {
  results: Movie[];
}

interface FetchParams {
  params: {
    query: string;
  };
  headers: {
    accept: string;
    Authorization: string;
  };
}

export default async function fetchMovies(
  searchValue: string
): Promise<Movie[]> {
  const fetchUrl: string = `https://api.themoviedb.org/3/search/movie`;
  const fetchParams: FetchParams = {
    params: {
      query: searchValue,
    },
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
  };
  try {
    const response = await axios.get<ResponseParams>(fetchUrl, fetchParams);
    if (response.data.results.length === 0) {
      toast.error("No movies found for your request");
      return [];
    }
    console.log(response);
    return response.data.results;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
