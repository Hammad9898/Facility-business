import axiosInstance from "../../services/axiosInstance";

const paymentsPath = "/InvestmentPromotion/Payments";

export const getPayments = async ({ queryKey }) => {
  const [, , { menuId, pageNo, pageSize, search, status }] = queryKey;

  return axiosInstance.get(paymentsPath, {
    params: {
      Menu_Id: menuId,
      status: status || undefined,
      pageNo: pageNo + 1,
      pageSize,
      search: search || undefined,
    },
  });
};

export const getPaymentDetail = async ({ queryKey }) => {
  const [, { applicationId, menuId }] = queryKey;

  return axiosInstance.get(`${paymentsPath}/${applicationId}`, {
    params: { Menu_Id: menuId },
  });
};

export const approvePayment = async ({ paymentId, menuId, remarks, body }) =>
  axiosInstance.post(
    `${paymentsPath}/attempts/${paymentId}/approve`,
    {
      remarks: remarks?.trim() || "",
      ...(body?.trim() ? { body: body.trim() } : {}),
    },
    { params: { Menu_Id: menuId } },
  );

export const rejectPayment = async ({ paymentId, menuId, reason }) =>
  axiosInstance.post(
    `${paymentsPath}/attempts/${paymentId}/reject`,
    { reason: reason.trim() },
    { params: { Menu_Id: menuId } },
  );

export const updatePaymentReceiptRemarks = async ({
  applicationId,
  menuId,
  remarks,
}) =>
  axiosInstance.put(
    `${paymentsPath}/${applicationId}/receipt/remarks`,
    { remarks: remarks?.trim() || "" },
    { params: { Menu_Id: menuId } },
  );

export const getInvoiceUrl = (applicationId, menuId) =>
  `${paymentsPath}/${applicationId}/invoice/pdf?Menu_Id=${encodeURIComponent(menuId)}`;

export const getPaymentSlipUrl = (paymentId, menuId) =>
  `${paymentsPath}/attempts/${paymentId}/slip?Menu_Id=${encodeURIComponent(menuId)}`;

