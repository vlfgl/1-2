import { useEffect, useState } from "react";
import { getReview } from "../lib/reviews";

function useReview(id) {
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setReview(await getReview(id));
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  return { review, loading, error, reload: load };
}

export default useReview;