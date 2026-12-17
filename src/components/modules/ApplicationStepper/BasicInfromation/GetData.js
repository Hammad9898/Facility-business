export const prefillBasicInfoForm = async ({
  data,
  setValue,
  marketSerOptions,
}) => {
  const marketsServedOptions =
    data.basicInfoMarketServedDetailViewByIdList?.map((market) => {
      const option = marketSerOptions.find(
        (opt) => opt.value === market.countryId
      );
      return (
        option || {
          label: market.countryName || "Unknown",
          value: market.countryId,
        }
      );
    }) || [];

  const urlList =
    data.basicInfoDocumentsDetailViewByIdList?.[0]?.financialStatementUrlList ||
    [];
  const representativeList =
    data.basicInfoDocumentsDetailViewByIdList?.[0]
      ?.representativeUrlListModel || [];

  // Prefill Financial Statements
  const financialFiles = await Promise.all(
    urlList.map(({ financialStatementUrl, fileName }) => {
      const dataUrl = `data:application/pdf;base64,${financialStatementUrl}`;
      return fetch(dataUrl)
        .then((res) => res.blob())
        .then(
          (blob) =>
            new File([blob], fileName || "statement.pdf", { type: blob.type })
        );
    })
  );
  setValue("basic_info.financialStatements", financialFiles, {
    shouldDirty: true,
  });

  // Prefill Representative Details
  const representativeFiles = await Promise.all(
    representativeList.map(({ representativeUrl, fileName }) => {
      const dataUrl = `data:application/pdf;base64,${representativeUrl}`;
      return fetch(dataUrl)
        .then((res) => res.blob())
        .then(
          (blob) =>
            new File([blob], fileName || "representative.pdf", {
              type: blob.type,
            })
        );
    })
  );
  setValue("basic_info.representativeDetails", representativeFiles, {
    shouldDirty: true,
  });

  // Prefill other fields...
  setValue("basic_info.subContractingZone", data?.zoneId?.trim() || "");
  setValue("basic_info.name", data.name || "");
  setValue("basic_info.image", data.logoLink || null);
  setValue("basic_info.email", data.email || "");
  setValue("basic_info.address", data.address || "");
  setValue("basic_info.cellno", data.cellNo || "");
  setValue("basic_info.phone", data.phone || "");
  setValue("basic_info.website", data.website || "");
  setValue("basic_info.bussinessDetails", data.presentBussinessDetailURL || "");
  setValue("basic_info.financialAssociation", data.financialAssociation || "");
  setValue(
    "basic_info.financialAssociationURL",
    data.financialAssociationURL || ""
  );
  setValue("basic_info.representative", data.representativeIfAny || "");

  setValue("basic_info.marketsServed", marketsServedOptions);

  // setValue("basic_info.city", { label: data.cityName, value: data.cityId });
  // setValue("basic_info.country", {
  //   label: data.countryName,
  //   value: data.countryId,
  // });
  setValue("basic_info.country", data.countryId, { shouldDirty: true });
  setValue("basic_info.city", data.cityId, { shouldDirty: true });

  setValue(
    "basic_info.photographs",
    data?.basicInfoPhotographsDetailViewByIdList || []
  );

  // Directors
  if (data.basicInfoDetailViewByIdList?.length) {
    const directors = data.basicInfoDetailViewByIdList.map(
      (director, index) => ({
        sno: index + 1,
        name: director.name || "",
        nationality: director.nationalityId || "",
        nicPassport: director.niC_PassportNo || "",
        residentialAddress: director.residentialAddress || "",
        ownerShip: director.owenerShip || "",
      })
    );
    setValue("basic_info.directors", directors);
  }
};
