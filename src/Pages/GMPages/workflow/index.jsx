import {
  AccountTreeRounded,
  ArrowForwardRounded,
  LayersOutlined,
} from "@mui/icons-material";
import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Col, Row } from "reactstrap";
import DashboardMenuAccordion from "../../../components/modules/DashboardMenuAccordion";
import { useTheme } from "../../../context/theme";
import {
  isFacilityWorkflowMenuExcluded,
  isFacilityWorkflowSubcategoryExcluded,
} from "../../../Layout/constants/menuVisibility";
import { getDepartmentKey } from "../../../utils/departmentAccess";
import "./index.css";

const formatProcessType = (value = "") =>
  String(value)
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => {
      const normalizedWord = word.toLowerCase();
      if (normalizedWord === "weboc") return "WeBOC";
      if (normalizedWord === "id") return "ID";
      if (normalizedWord === "noc") return "NOC";
      return `${word.charAt(0).toUpperCase()}${word.slice(1).toLowerCase()}`;
    })
    .join(" ");

export default function Workflow() {
  const { themeMode } = useTheme();
  const workflowMenus = useSelector(
    (state) => state.dashboard.dashboard || [],
  );
  const departmentName = useSelector(
    (state) => state.auth.user?.departmentName,
  );
  const isFacilityWorkflow = getDepartmentKey(departmentName) === "facilities";
  const [expandedMenuId, setExpandedMenuId] = useState(null);
  const [selectedProcessType, setSelectedProcessType] = useState(null);

  const facilityMenuGroups = useMemo(() => {
    const groups = new Map();

    workflowMenus
      .filter(
        (menu) =>
          !isFacilityWorkflowSubcategoryExcluded(menu.processType) &&
          !isFacilityWorkflowMenuExcluded(menu.menuName),
      )
      .forEach((menu) => {
        const processType = menu.processType || "Other Services";
        if (!groups.has(processType)) groups.set(processType, []);
        groups.get(processType).push(menu);
      });

    return Array.from(groups, ([processType, menus]) => ({
      processType,
      menus,
    }));
  }, [workflowMenus]);

  const visibleMenus = isFacilityWorkflow
    ? facilityMenuGroups.find(
        (group) => group.processType === selectedProcessType,
      )?.menus || []
    : workflowMenus;

  const theme = createTheme({
    palette: {
      mode: themeMode === "dark" ? "dark" : "light",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="workflow-container">
        <Row className="workflow-content-row">
          <div className="workflow-page-heading mb-4">
            <span className="workflow-page-heading__eyebrow">
              {isFacilityWorkflow ? "Facility" : "Investment Promotion"}
            </span>
            <h4 className="workflow-heading">Workflow</h4>
          </div>

          {isFacilityWorkflow && (
            <Col lg={12} className="mb-4">
              <div className="workflow-service-grid">
                {facilityMenuGroups.map((group) => {
                  const isSelected = group.processType === selectedProcessType;

                  return (
                    <button
                      type="button"
                      className={`workflow-service-card${
                        isSelected ? " workflow-service-card--active" : ""
                      }`}
                      key={group.processType}
                      onClick={() => {
                        setSelectedProcessType(group.processType);
                        setExpandedMenuId(null);
                      }}
                    >
                      <span className="workflow-service-card__icon">
                        {isSelected ? <AccountTreeRounded /> : <LayersOutlined />}
                      </span>
                      <span className="workflow-service-card__content">
                        <strong>{formatProcessType(group.processType)}</strong>
                        <small>
                          {group.menus.length} menu{group.menus.length === 1 ? "" : "s"}
                        </small>
                      </span>
                      <ArrowForwardRounded className="workflow-service-card__arrow" />
                    </button>
                  );
                })}
              </div>

              {!selectedProcessType && facilityMenuGroups.length > 0 && (
                <div className="workflow-service-prompt">
                  Select a service card to view its workflow menus.
                </div>
              )}
            </Col>
          )}

          {visibleMenus.map((menu, index) => (
            <Col
              lg={12}
              className="workflow-accordion-column mb-3"
              key={menu.menuId ?? `${menu.menuName}-${index}`}
            >
              <DashboardMenuAccordion
                menu={menu}
                useMockData={isFacilityWorkflow}
                expanded={String(expandedMenuId) === String(menu.menuId)}
                onExpandedChange={(isExpanded) => {
                  setExpandedMenuId(isExpanded ? menu.menuId : null);
                }}
              />
            </Col>
          ))}

          {isFacilityWorkflow && facilityMenuGroups.length === 0 && (
            <Col lg={12}>
              <div className="workflow-service-prompt">
                No workflow menus are available for this user.
              </div>
            </Col>
          )}
        </Row>
      </Box>
    </ThemeProvider>
  );
}
