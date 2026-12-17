import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const DEBOUNCE_DELAY = 500;

export function useLovQuery(
  queryKeyPrefix,
  fetchFn,
  fixedParams = {},
  enabled = true
) {
  const [ searchTerm, setSearchTerm ] = useState("");
  const [ debouncedSearch, setDebouncedSearch ] = useState("");
  const [ options, setOptions ] = useState([]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const { data , isFetching } = useQuery({
    queryKey: [queryKeyPrefix, { ...fixedParams, search: debouncedSearch }],
    queryFn: fetchFn,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    enabled, // Only fetch when enabled is true
  });

  useEffect(() => {
    const payload = data?.data?.data ?? data?.data;
    const records = Array.isArray(payload)
      ? payload
      : [
          payload?.data,
          payload?.items,
          payload?.records,
          payload?.options,
          payload?.result,
        ].find(Array.isArray) ?? [];

    const mapped = records.map((item) => ({
      label:
        item.name ??
        item.label ??
        item.userName ??
        item.countryName ??
        item.cityName ??
        item.zoneName ??
        "No Name",
      value:
        item.id ??
        item.value ??
        item.userId ??
        item.countryId ??
        item.cityId ??
        item.zoneId ??
        "No ID",
    }));

    setOptions(mapped);
  }, [data]);

  return {
    options,
    isFetching,
    searchTerm,
    setSearchTerm,
  };
}
