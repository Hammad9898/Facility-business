export const flattenUserMenus = (menuData = []) =>
  menuData.flatMap((module) =>
    (module?.subCategories || []).flatMap((subCategory) =>
      (subCategory?.menus || []).map((menu) => ({
        id: menu?.menuId?.toString(),
        stageCode: menu?.menuName,
        label: menu?.menuAlias,
        url: menu?.menuUrl,
        sequenceNo: menu?.sequenceNo,
        processType: subCategory?.menuSubCategoryName,
        moduleName: module?.moduleName,
      })),
    ),
  );
