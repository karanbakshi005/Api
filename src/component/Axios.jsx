import { useEffect, useState } from "react";
import axios from "axios";

// Dummy Card component for demonstration
const Card = ({ movieData }) => (
  <li>
    <strong>ID:</strong> {movieData.id} <br />
    <strong>Title:</strong> {movieData.title}
  </li>
);

const Axios = () => {
  const [data, setData] = useState([]);
  const API = "https://jsonplaceholder.typicode.com/todos";

  const getMovieData = async () => {
    try {
      const res = await axios.get(API);
      // The API returns a single object, not an array
      setData(res.data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMovieData();
  }, []);

  return (
    <div>
      <h1>Movie</h1>
      <ul>
        {data.map((movie) => (
          <li key={movie.id}>
            <strong>ID:</strong>{movie.id}<br/>
            <strong>title:</strong>{movie.title}<br/>
            <strong>Completed:</strong>{movie.completed ? "Yes" : "No"}
          </li>
        ))}
      </ul>
      {/* <ul>
        {data.map((curElem) => {
          return <Card key={curElem.id} movieData={curElem} />;
        })}
      </ul> */}
    </div>
  );
};

export default Axios;
