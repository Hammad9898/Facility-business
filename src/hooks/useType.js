import { useQuery } from "@tanstack/react-query";
import { getApplication } from "../api/application";
import React from "react";
import { useDispatch } from "react-redux";
import { setDashboardData } from "../redux/formSlice";
import { list } from "../lib/CONSTANT";

export const useType = () => {
  const dispatch = useDispatch();
  const { data, ...rest } = useQuery({
    queryKey: ["get_application"],
    queryFn: getApplication,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
  });

  // Dispatch the data to Redux store after render
  // React.useEffect(() => {
  //   if (data) {
  //     const list = data.data.data || [];
  //     dispatch(setDashboardData(list));
  //   }
  // }, [data, dispatch]);

  // Compute groupedData without side effects
  const groupedData = React.useMemo(() => {
    const map = new Map();

    list.forEach((item) => {
      const key = item.type?.trim().toLowerCase();
      if (!map.has(key)) map.set(key, []);
      map.get(key).push({
        id: item.id,
        referenceId: item.referenceId,
        submissionDate: item.submissionDate
          ? new Date(item.submissionDate).toISOString().split("T")[0]
          : "—",
        companyName: item.companyName,
        applicationType: item.applicationType,
        status: item.status,
        children: item.children || [],
      });
    });

    return map;
  }, [data]);

  return { groupedData, rawData: data, ...rest };
};
