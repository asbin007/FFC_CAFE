import { useEffect, useState } from "react";
import { fetchMenu } from "../services/menuService";
import type { MenuItem } from "../utils/types";

export const useMenu = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchMenu();
        setMenu(data);
      } catch (err) {
        setError("Failed to load menu");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return { menu, loading, error };
};
