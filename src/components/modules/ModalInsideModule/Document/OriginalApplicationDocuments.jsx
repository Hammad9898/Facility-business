import VisibilityIcon from "@mui/icons-material/Visibility";
import { Alert, Button, Paper, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useQuery } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { useMemo, useState } from "react";
import { getInvesterDocuments } from "../../../../api/dashboard/investmentPromotion";
import { decryptPayload } from "../../../../helper/encryptPayload";
import { CustomFooter } from "../../../../utils/CustomFooterDG";

const getDocumentUrl = (document) =>
  document.document ??
  document.documentUrl ??
  document.documentPath ??
  document.fileUrl ??
  document.filePath ??
  "";

const openDocument = (document) => {
  const documentUrl = getDocumentUrl(document);
  if (!documentUrl) return;
  const viewUrl = /^(https?:|data:|blob:)/i.test(documentUrl)
    ? documentUrl
    : `data:application/pdf;base64,${documentUrl}`;
  window.open(viewUrl, "_blank", "noopener,noreferrer");
};

export default function OriginalApplicationDocuments({ applicationId }) {
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 5,
  });

  const { data: response, isFetching, error } = useQuery({
    queryKey: [
      "get_invester_Document",
      {
        id: applicationId,
        PageNo: paginationModel.page,
        PageSize: paginationModel.pageSize,
      },
    ],
    queryFn: getInvesterDocuments,
    enabled: applicationId !== null && applicationId !== undefined,
    keepPreviousData: true,
    refetchOnWindowFocus: false,
  });

  const payload = useMemo(
    () => (response ? decryptPayload(response.data) : null),
    [response],
  );
  const documents = useMemo(() => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    if (Array.isArray(payload?.data?.data)) return payload.data.data;
    if (Array.isArray(payload?.items)) return payload.items;
    return [];
  }, [payload]);
  const rows = useMemo(
    () =>
      documents.map((document, index) => ({
        ...document,
        id:
          document.id ??
          document.documentId ??
          document.investorDocumentId ??
          `${paginationModel.page}-${index}`,
        documentName:
          document.documentType ??
          document.documentTypeName ??
          document.DocumentType ??
          "-",
        fileName:
          document.documentName ??
          document.fileName ??
          document.DocumentName ??
          "-",
      })),
    [documents, paginationModel.page],
  );
  const totalCount = Number(
    payload?.data?.totalRecords ??
      payload?.totalRecords ??
      payload?.totalCount ??
      rows.length,
  );

  const columns = [
    {
      field: "documentName",
      headerName: "Document Name",
      minWidth: 220,
      flex: 1,
      disableColumnMenu: true,
    },
    {
      field: "fileName",
      headerName: "File Name",
      minWidth: 260,
      flex: 1,
      disableColumnMenu: true,
    },
    {
      field: "actions",
      headerName: "Actions",
      minWidth: 160,
      flex: 0.7,
      sortable: false,
      disableColumnMenu: true,
      renderCell: ({ row }) => (
        <Button
          className="dashboard-action-button"
          variant="contained"
          endIcon={<VisibilityIcon fontSize="small" />}
          disabled={!getDocumentUrl(row)}
          onClick={() => openDocument(row)}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <>
      <div className="documents-table-heading documents-table-heading--stacked">
        <div>
          <Typography variant="h6">Application Submission Documents</Typography>
          <Typography variant="body2" color="text.secondary">
            Documents submitted by the applicant with the original application.
          </Typography>
        </div>
      </div>
      {error ? (
        <Alert severity="error">
          {error?.response?.data?.message ||
            "Application documents could not be loaded."}
        </Alert>
      ) : (
        <Paper className="documents-table-paper" elevation={0}>
          <DataGrid
            autoHeight
            rows={rows}
            columns={columns}
            rowHeight={46}
            columnHeaderHeight={50}
            loading={isFetching}
            paginationMode="server"
            paginationModel={paginationModel}
            rowCount={Number.isFinite(totalCount) ? totalCount : 0}
            onPaginationModelChange={setPaginationModel}
            pageSizeOptions={[5, 10, 25]}
            disableRowSelectionOnClick
            localeText={{ noRowsLabel: "No application documents available" }}
            slots={{
              footer: () => (
                <CustomFooter
                  totalCount={Number.isFinite(totalCount) ? totalCount : 0}
                />
              ),
            }}
          />
        </Paper>
      )}
    </>
  );
}

OriginalApplicationDocuments.propTypes = {
  applicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
