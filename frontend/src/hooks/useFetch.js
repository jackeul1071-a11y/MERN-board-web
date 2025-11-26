import { useEffect, useState } from "react";
import useWorkoutsContext from "./useWorkoutsContext";
import useAuthContext from "./useAuthContext";

const useFetch = (url) => {
  const { workouts, dispatch } = useWorkoutsContext();
  const { user } = useAuthContext();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const abortCont = new AbortController();

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(url, {
          signal: abortCont.signal,
          headers: { Authorization: `Bearer ${user.token}` },
        });

        if (!response.ok) throw new Error("数据库获取失败");

        const json = await response.json();
        dispatch({ type: "SET_WORKOUTS", payload: json });
      } catch (err) {
        if (err.name === "AbortError") {
          console.log("中止请求");
        } else {
          setError(err.message);
        }
      } finally {
        setIsLoading(false);
      }
    };
    if (user) {
      fetchData();
      setIsLoading(false);
    }

    return () => {
      abortCont.abort();
    };
  }, [url, dispatch, user]);
  return { workouts, isLoading, error };
};

export default useFetch;
