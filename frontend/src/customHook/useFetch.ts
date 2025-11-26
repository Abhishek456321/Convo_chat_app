import axios, { type AxiosRequestConfig } from "axios";
import { useEffect, useState } from "react";
function useFetch<T = unknown>(config: AxiosRequestConfig) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const fetchdata = async () => {
    try {
      const res = await axios({ ...config });
      if (res.data.success) {
        setData(res.data.data);
      } else {
        setError(res.data.message);
      }
    } catch (error: any) {
      setError("Server/db error.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchdata();
  }, []);
  return { data, loading, error };
}

export default useFetch;
