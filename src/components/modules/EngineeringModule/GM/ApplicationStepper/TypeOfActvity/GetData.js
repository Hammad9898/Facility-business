export const prefillTypeOfActForm = async ({
  data,
  setValue,
  replace,
  proposedMarketOptions,
}) => {
  const transformApiDataToFormData = (apiData) => {
    return apiData.map((item) => ({
      finishGoods: item.finishGoods || "",
      iorDetailHsCodeBaseModel:
        item.iorHsCodeDetailViewByIdList?.map((hsCode) => ({
          label: hsCode.hsCodeName,
          value: hsCode.hsCodeId,
        })) || [],
      uomId: item.uomId || "",
      estimateQty: item.estimateQty || "",
      // Preserve original data if needed
      originalData: item,
    }));
  };

  const proposedMarketOption =
    data.proposedCountryDetailViewByIdList?.map((market) => {
      const option = proposedMarketOptions.find(
        (opt) => opt.value === market.countryId
      );
      return (
        option || {
          label: market.countryName || "Unknown",
          value: market.countryId,
        }
      );
    }) || [];
  if (data) {
    setValue("activity.activityName", data?.name || "");
    setValue("activity.activityDescription", data?.description || "");
    setValue(
      "activity.activityType.tradingNoChangePCT",
      data?.isTradingOrCommNoChangeInPCT || false
    );
    setValue("activity.activityType.changePCT", data?.isChangeInPCT || false);
    setValue("activity.activityType.isFinancial", data?.isFinancial || false);
    setValue("activity.activityType.isOthers", data?.isOthers || false);
    setValue("activity.items", data?.tradingProjectItems || "");
    setValue("activity.detailsOfProcessIfany", data?.processDetailIfAny || "");
    setValue("activity.exFactoryCostType", data?.exFactoryCost || 0);
    setValue("activity.proposedMarketing", proposedMarketOption || 0);
    setValue("activity.detailsOfProcessAttachment", data?.processDetailLink);
    setValue(
      "activity.proposedMarketingCheckbox.localGoodsExport",
      data?.isLocalGoodsForExport || false
    );
    setValue(
      "activity.proposedMarketingCheckbox.foreignGoodsLocal",
      data?.isForeignGoodsForLocalMarket || false
    );
    setValue(
      "activity.proposedMarketingCheckbox.foreignGoodsForeign",
      data?.isForeignGoodsForForeignMarket || false
    );
    setValue(
      "activity.proposedLineOfProduction",
      data?.proposedProductionLine || ""
    );
    setValue(
      "activity.futureProductionPlanItems",
      data?.futureProductionItems || ""
    );
    setValue("activity.usesOfProducts", data?.productUsage || "");
    setValue(
      "activity.futureProductionPlanItemsSecondary",
      data?.futureProductionPlan || ""
    );
    setValue(
      "activity.technicalCollaborationDetails",
      data?.technicalCollaborationDetails || ""
    );
    setValue(
      "activity.brandManufactureDetails",
      data?.brandManufacturingDetails || ""
    );
    setValue(
      "activity.salesArrangements",
      data?.marketingLicensingAgreement || ""
    );
    setValue("activity.detailsOfWastages", data?.detailOfWastages || "");
    setValue("activity.pctOfFinalProduction", data?.pctFinalProductLink);
    setValue("activity.pctOfRawMaterial", data?.pctRawMaterialLink);
    setValue("activity.manufacturingValue", data?.valueAdditionProcessLink);
    setValue(
      "activity.technicalCollaboration",
      data?.technicalCollaborationLink
    );
    setValue("activity.brandManufacture", data?.brandManufacturingLink);
    setValue(
      "activity.iorDetailViewModel",
      transformApiDataToFormData(data?.iorDetailViewByIdList)
    );
    const costData = data?.typeOfActivityDetailViewByIdList || [];
    if (Array.isArray(costData) && costData.length > 0) {
      const formattedCosts = costData.map((cost) => ({
        costType: cost.costType || "",
        foreignvalue: cost.inUSMillion || "",
        totalValue: cost.total || cost.localValue + cost.foreignvalue || "0.00",
      }));
      replace(formattedCosts);
    }

    setValue(
      "activity.iorDetailViewModel",
      transformApiDataToFormData(data?.iorDetailViewByIdList)
    );
  }
};
