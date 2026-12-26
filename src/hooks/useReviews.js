import { useEffect, useState } from "react";
import { getReviews } from "../lib/reviews";

function useReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setReviews(await getReviews());
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return { reviews, loading, error, reload: load };
}

export default useReviews;