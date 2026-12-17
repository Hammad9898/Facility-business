import React from "react";
import { Row, Col } from "reactstrap";
import "./index.css";
import Notification from "../../../assets/images/notification.svg";
import Accnoument from "../../../assets/images/announcemet.svg";
import Accesability from "../../../assets/images/Accesability.svg";
import news from "../../../assets/images/news.svg";
import NotificationWhite from "../../../assets/images/notification-w.svg";
import AccnoumentWhite from "../../../assets/images/news-w.svg";
import AccesabilityWhite from "../../../assets/images/Accessibility-w.svg";
import newsWhite from "../../../assets/images/annocument-w.svg";
import Menu from "@mui/material/Menu";
import Divider from "@mui/material/Divider";
import Increment from "../../../assets/images/Increment.svg";
import Decrement from "../../../assets/images/Decrement.svg";
import IncrementW from "../../../assets/images/Incrementw.svg";
import DecrementW from "../../../assets/images/Decrementw.svg";
import { styled } from "@mui/material/styles";
import Slider from "@mui/material/Slider";
import VolumeOff from "../../../assets/images/volume-off.svg";
import EyeOff from "../../../assets/images/eye-off.svg";
import VolumeOn from "../../../assets/images/volume-on.svg";
import EyeOn from "../../../assets/images/eye-on.svg";
import EyeWoff from "../../../assets/images/Eye-w-off.svg";
import VolumeWoff from "../../../assets/images/Volume-w-off.svg";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useState } from "react";
import NotificationLogo from "../../../assets/images/Red-annoument.svg";
import EpzaLogo from "../../../assets/images/Notification-logo.svg";
import { useTheme } from "../../../context/theme";
import { useEffect } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { CssBaseline, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Logo from "../../../assets/images/epzaLogo-B.svg";
import DehazeOutlinedIcon from "@mui/icons-material/DehazeOutlined";
import ExpandDownIcon from "../../../assets/images/ChevronDown.svg";
import ExpandDownIconWhite from "../../../assets/images/ChevronDownWhite.svg";
import { useMediaQuery } from "@mui/material";
import { BorderColor, Logout, Settings } from "@mui/icons-material";
import { ListItemIcon, MenuItem } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { logoutApi } from "../../../api/api";
import { useNotifications } from "@toolpad/core";
import { handleLogout } from "../../../redux/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { dashboard } from "../../../redux/menuSlice";

const StyledMenu = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 16,
    backgroundColor: useTheme().themeMode === "dark" ? "#2f2e2e" : "",
    marginTop: theme.spacing(1),
    minWidth: 300,
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "12px 0px",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(2.5),
      },
    },
  },
}));

const StyledMenuNotification = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 16,
    backgroundColor: useTheme().themeMode === "dark" ? "#2f2e2e" : "",
    marginTop: theme.spacing(2),
    width: 430,
    maxHeight: 400, // Set your desired height (example: 400px)
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "16px 0px",
      maxHeight: "calc(100vh - 200px)", // Adjust based on space
      overflowY: "auto", // Enable scrolling if the content exceeds max height
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(2.5),
      },
    },
  },
}));

const MaterialUISwitch = styled(Switch)(({ theme }) => ({
  width: 80,
  height: 34,
  padding: 7,
  "& .MuiSwitch-switchBase": {
    margin: 1,
    padding: 0,
    transform: "translateX(6px)",
    "&.Mui-checked": {
      color: "#fff",
      transform: "translateX(44px)",
      "& .MuiSwitch-thumb:before": {
        backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          "#fff"
        )}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
      },
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: "#E5F2FF",
        ...theme.applyStyles("dark", {
          backgroundColor: "#8796A5",
        }),
      },
    },
  },
  "& .MuiSwitch-thumb": {
    backgroundColor: "#1976D2",
    width: 28,
    height: 28,
    marginTop: "2px",
    "&::before": {
      content: "''",
      position: "absolute",
      width: "100%",
      height: "100%",
      left: 0,
      top: 0,
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="18" width="18" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
        "#fff"
      )}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
    },
    ...theme.applyStyles("dark", {
      backgroundColor: "#003892",
    }),
  },
  "& .MuiSwitch-track": {
    opacity: 1,
    backgroundColor: "#E5F2FF",
    borderRadius: 20 / 2,
    ...theme.applyStyles("dark", {
      backgroundColor: "#E5F2FF",
    }),
  },
}));

const marks = [{ value: 0 }, { value: 30 }, { value: 60 }, { value: 100 }];

const AccesabilitySmall = (
  <svg
    width="20"
    height="24"
    viewBox="0 0 30 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15 7.5625C15.649 7.5625 16.2834 7.37006 16.823 7.00951C17.3626 6.64896 17.7831 6.1365 18.0315 5.53693C18.2798 4.93736 18.3448 4.27761 18.2182 3.64111C18.0916 3.00461 17.7791 2.41995 17.3202 1.96106C16.8613 1.50217 16.2766 1.18966 15.6401 1.06305C15.0036 0.936442 14.3439 1.00142 13.7443 1.24977C13.1447 1.49812 12.6323 1.91869 12.2717 2.45829C11.9112 2.99789 11.7187 3.63228 11.7187 4.28125C11.7197 5.15121 12.0657 5.98527 12.6808 6.60042C13.296 7.21557 14.13 7.56157 15 7.5625Z"
      stroke="black"
      stroke-width="2"
    />
    <path
      d="M4.6876 9.60929L4.71396 9.61632L4.73857 9.62394C4.79717 9.64035 4.85576 9.65793 4.91435 9.67609C6.00478 9.99601 11.297 11.4878 15.0253 11.4878C18.4899 11.4878 23.3034 10.1987 24.8433 9.76105C24.9965 9.70179 25.153 9.65132 25.312 9.60988C26.4253 9.31691 27.187 10.4478 27.187 11.4814C27.187 12.505 26.2671 12.9925 25.3384 13.3423V13.3587L19.7591 15.1013C19.189 15.3198 19.0366 15.5431 18.9622 15.7364C18.7202 16.3569 18.9136 17.5857 18.9821 18.0146L19.322 20.6513L21.2081 30.9749C21.214 31.003 21.2192 31.0318 21.2239 31.0611L21.2374 31.1355C21.3733 32.0818 20.6784 32.9999 19.3624 32.9999C18.214 32.9999 17.7071 32.2071 17.4874 31.1284C17.4874 31.1284 15.8468 21.8958 15.0265 21.8958C14.2062 21.8958 12.5163 31.1284 12.5163 31.1284C12.2966 32.2071 11.7897 32.9999 10.6413 32.9999C9.32178 32.9999 8.62685 32.0777 8.76631 31.1284C8.77861 31.0476 8.79326 30.9679 8.81084 30.8905L10.7228 20.6525L11.062 18.0157C11.3075 16.48 11.1101 15.9726 11.0433 15.8536C11.0415 15.8508 11.0399 15.8479 11.0386 15.8448C10.9753 15.7277 10.687 15.4652 10.0144 15.2126L4.7831 13.3839C4.75097 13.3753 4.71929 13.3652 4.68818 13.3534C3.75068 13.0019 2.81318 12.5155 2.81318 11.4825C2.81318 10.4495 3.57432 9.31691 4.6876 9.60929Z"
      stroke="black"
      stroke-width="2"
    />
  </svg>
);

const Header = ({
  isMobile,
  openToggle,
  isSmallHeaderSize,
  isMidHeaderSize,
}) => {
  const isProfileNameDisable = useMediaQuery("(min-width:1250px)");
  const notifications = useNotifications();
  const user = useSelector((state) => state?.auth?.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    setLightTheme,
    textDisable1,
    setTextDisable1,
    textDisable2,
    setTextDisable2,
    toggleTheme,
    themeMode,
    isTextToSpeechEnabled,
    colorBlind,
    changeBlind,
    TextIncrement,
    increment,
    TextDecrement,
    toggleTextToSpeech,
    normalTheme,
    blindTheme,
  } = useTheme();

  const {
    data: response,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["logout"],
    queryFn: logoutApi,
    enabled: false, // Disable automatic fetching
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const handleClose1x = () => {
    setAnchorEl1x(null);
  };

  const handleLogx = async () => {
    try {
      const { data } = await refetch();
      if ( data?.data?.statusCode == "200" ) {
        setLightTheme();

        notifications.show( data?.data?.message, {
          severity: "success",
        });

        dispatch( handleLogout() );
          dispatch( dashboard([] ));

        navigate("/login");
        handleClose1x();
        // Now you'll get the latest response here
      } // If you need to close a modal or perform any action
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };

  const [anchorEl1x, setAnchorEl1x] = useState(null);
  const open1x = Boolean(anchorEl1x);

  const handleClick1x = (event) => {
    setAnchorEl1x(event.currentTarget);
  };

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [anchorElNoti, setAnchorElNotif] = React.useState(null);
  const openNoti = Boolean(anchorElNoti);

  const handleClickNoti = (event) => {
    setAnchorElNotif(event.currentTarget);
  };

  const handleCloseNoti = () => {
    setAnchorElNotif(null);
  };

  const [anchorElNews, setAnchorElNews] = React.useState(null);
  const openNews = Boolean(anchorElNews);

  const handleClickNews = (event) => {
    setAnchorElNews(event.currentTarget);
  };

  const handleCloseNews = () => {
    setAnchorElNews(null);
  };

  const [anchorElAnnoc, setAnchorElAnnoc] = React.useState(null);
  const openAnnoc = Boolean(anchorElAnnoc);

  const handleClickAnnoc = (event) => {
    setAnchorElAnnoc(event.currentTarget);
  };

  const handleCloseAnnoc = () => {
    setAnchorElAnnoc(null);
  };

  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    const storedToggleState = localStorage.getItem("toggleState");
    if (storedToggleState) {
      setToggle(JSON.parse(storedToggleState));
    }
  }, []);

  const [value, setValue] = useState(0);
  const [clicks, setClicks] = useState(0);

  const maxClicks = 3; // Maximum allowed clicks
  const marks = [{ value: 0 }, { value: 1 }, { value: 2 }, { value: 3 }];

  // Increment Function
  const handleIncrement = () => {
    if (clicks + 1 <= maxClicks) {
      const nextIndex = marks.findIndex((mark) => mark.value === value) + 1;
      if (nextIndex < marks.length) {
        setValue(marks[nextIndex].value);
        setClicks(clicks + 1);
        TextIncrement(); // Call the external function

        // Disable button when max size is reached
        if (clicks + 1 === maxClicks) {
          setTextDisable1(true);
        } else {
          setTextDisable1(false);
        }
        setTextDisable2(false);
      }
    }
  };

  // Decrement Function
  const handleDecrement = () => {
    if (clicks > 0) {
      const prevIndex = marks.findIndex((mark) => mark.value === value) - 1;
      if (prevIndex >= 0) {
        setValue(marks[prevIndex].value);
        setClicks(clicks - 1);
        TextDecrement(); // Call the external function

        if (clicks - 1 === 0) {
          setTextDisable2(true);
        } else {
          setTextDisable2(false);
        }
        setTextDisable1(false);
      }
    }
  };

  const AnnouncementData = [
    {
      title: "New Investment Opportunities Open!",
      description:
        "Explore exclusive investment zones in manufacturing & exports. Apply by March 15, 2025.",
      date: "10m",
    },
    {
      title: "Fast-Track Approvals",
      description:
        "Explore exclusive investment zones in manufacturing & exports. Apply by March 15, 2025.",
      date: "1d",
    },
    {
      title: "New Investment Opportunities Open!",
      description:
        "Explore exclusive investment zones in manufacturing & exports. Apply by March 15, 2025.",
      date: "5d",
    },
  ];

  const LatestNewsData = [
    {
      title: "New Export Growth Milestone",
      description:
        "EPZA achieves a 15% increase in exports, strengthening Pakistan’s global trade position.",
      date: "10m",
    },
    {
      title: "Investment Inflows Rising",
      description:
        "Over $500M new investments secured in textiles, logistics, and manufacturing sectors.",
      date: "1d",
    },
    {
      title: "Green Energy Initiative Launched",
      description:
        " EPZA introduces solar-powered industrial zones to promote sustainable investments.",
      date: "5d",
    },
    {
      title: "Strategic Partnership Signed",
      description:
        "EPZA collaborates with global investors to enhance industrial infrastructure & trade.",
      date: "8d",
    },
  ];

  const NotificationsData = [
    {
      title: "Form Submitted Successfully",
      description:
        "Your investment proposal has been received. We will review it and update the status soon. ✅",
      date: "10m",
    },
    {
      title: "Proposal Under Review",
      description:
        "Your application is currently being reviewed. Stay tuned for updates. 🔍",
      date: "1d",
    },
    {
      title: "Additional Information Required",
      description:
        "Your proposal requires additional documents. Please upload them at your earliest convenience. 📄",
      date: "5d",
    },
    {
      title: "Proposal Approved",
      description:
        "Congratulations! Your investment application has been approved. Check details in your dashboard. 🎉",
      date: "8d",
    },
  ];

  const handleBlindNess = () => {
    changeBlind();
  };

  const handleVoice = () => {
    toggleTextToSpeech(); // Enable text-to-speech only when it's disabled
  };

  const handleToggle = () => {
    setToggle(!toggle);
    localStorage.setItem("toggleState", JSON.stringify(!toggle));
    toggleTheme();
  };

  const darkTheme = createTheme({
    palette: {
      mode: "dark", // Enables MUI's built-in dark mode
    },
  });

  const lightTheme = createTheme({
    palette: {
      mode: "light", // Default light theme
    },
  });
  return (
    <div
      className="app-header"
      style={{
        position: "fixed",
        zIndex: 1000,
        width: "100vw",
        backgroundColor: themeMode === "dark" ? "var(--header-bg)" : "white",
      }}
    >
      <Row
        className="app-header__row"
        style={{
          alignItems: "center",
          padding: " 5px",
          paddingLeft: isMobile ? "20px" : "18px",
          paddingRight: isMobile ? "20px" : "18px",
        }}
      >
        <Col xl={4} lg={4} md={12} sm={12}>
          <div className="d-flex align-items-center">
            {isMobile && (
              <>
                <div
                  style={{ cursor: "pointer" }}
                  className="pe-2 d-flex align-items-center toggle-ico"
                >
                  <DehazeOutlinedIcon
                    onClick={() => openToggle(true)}
                    sx={{
                      color: themeMode === "light" ? "black" : "white",
                      fontSize: 23,
                    }}
                  />
                </div>
              </>
            )}

            <img
              src={Logo}
              className="app-header__logo me-3"
              alt="EPZA logo"
              style={{
                width: "70px",
                height: "70px",
                objectFit: "contain",
              }}
            />

            <Col md={6}>
              {!isSmallHeaderSize && (
                <div
                  className={
                    themeMode === "dark"
                      ? "export-progress-dark"
                      : "export-progress"
                  }
                >
                  <span>EPZA PORTAL</span>
                  <h3>{user?.organizationName || "Export Processing Zones Authority"}</h3>
                </div>
              )}
            </Col>
            {(isMobile || isMidHeaderSize || isSmallHeaderSize) && (
              <>
                <Box sx={{ bgcolor: "", width: "75%" }}>
                  <div className="d-flex justify-content-end">
                    <div
                      className="d-flex "
                      style={{
                        gap: "15px",
                        paddingTop: "10px",
                        paddingBottom: "10px",
                        paddingRight: "10px",
                      }}
                    >
                      <div
                        className={
                          themeMode === "dark" ? "icon-bg-dark" : "icon-bg"
                        }
                        style={{
                          height: "30px",
                          width: "30px",
                          padding: "17px",
                          marginTop: "5px",
                        }}
                        onClick={handleClick}
                      >
                        <img
                          src={
                            themeMode === "light"
                              ? Accesability
                              : AccesabilityWhite
                          }
                          alt=""
                        />
                      </div>

                      <StyledMenu
                        style={{
                          filter:
                            colorBlind === "normal"
                              ? normalTheme.filter
                              : blindTheme.filter,
                        }}
                        id="demo-customized-menu"
                        MenuListProps={{
                          "aria-labelledby": "demo-customized-button",
                        }}
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                      >
                        <span
                          className="accessibiity-title px-3"
                          style={{
                            color: themeMode == "light" ? "#000000" : "#E3E3E3",
                          }}
                        >
                          Accessibility
                        </span>

                        <div className="text-incremnt px-3">
                          <span
                            style={{
                              color: themeMode === "dark" ? "#f6f6f6" : "",
                            }}
                          >
                            Text Size
                          </span>
                          <div className="d-flex mb-2 align-items-center">
                            {/* Decrement Button */}
                            <img
                              src={
                                themeMode == "light" ? Decrement : DecrementW
                              }
                              alt="Decrement"
                              style={{
                                cursor: textDisable2
                                  ? "not-allowed"
                                  : "pointer",
                                filter: textDisable2
                                  ? "grayscale(100%) opacity(0.5)"
                                  : "none",
                                width: "25px",
                                height: "25px",
                              }}
                              className="me-3"
                              onClick={!textDisable2 ? handleDecrement : null}
                            />

                            {/* Slider Component */}
                            <Slider
                              track="inverted"
                              aria-labelledby="track-inverted-slider"
                              value={value}
                              marks={marks}
                              min={0}
                              max={3}
                              step={1}
                              sx={{
                                "& .MuiSlider-track": { color: "#1976D2" },
                                "& .MuiSlider-thumb": { color: "#1976D2" },
                                "& .MuiSlider-rail": { color: "#E5F2FF" },
                                "& .MuiSlider-mark": {
                                  backgroundColor: "#1976D2",
                                  width: "4px",
                                  height: "4px",
                                  borderRadius: "50%",
                                },
                                "& .MuiSlider-markLabel": {
                                  color: "white",
                                  fontSize: "14px",
                                },
                              }}
                            />

                            {/* Increment Button */}
                            <img
                              src={
                                themeMode == "light" ? Increment : IncrementW
                              }
                              alt="Increment"
                              style={{
                                cursor: textDisable1
                                  ? "not-allowed"
                                  : "pointer",
                                filter: textDisable1
                                  ? "grayscale(100%) opacity(0.5)"
                                  : "none",
                                width: "30px",
                                height: "30px",
                              }}
                              className="ms-3"
                              onClick={!textDisable1 ? handleIncrement : null}
                            />
                          </div>
                        </div>
                        <Divider sx={{ my: 0.5 }} />
                        <div className="text-incremnt my-2 px-3">
                          <div
                            className="d-flex "
                            style={{ justifyContent: "space-between" }}
                          >
                            <span
                              className="acc-title-icon"
                              style={{
                                color:
                                  themeMode == "light" ? "#000000" : "#E3E3E3",
                              }}
                            >
                              Listen
                            </span>

                            <img
                              src={
                                themeMode == "light"
                                  ? !isTextToSpeechEnabled
                                    ? VolumeOff
                                    : VolumeOn
                                  : VolumeWoff
                              }
                              alt=""
                              style={{
                                width: "30px",
                                height: "30px",
                                cursor: "pointer",
                              }}
                              onClick={handleVoice}
                            />
                          </div>
                        </div>

                        <Divider sx={{ my: 0.5 }} />

                        <div className="text-incremnt my-2 px-3">
                          <div
                            className="d-flex"
                            style={{ justifyContent: "space-between" }}
                          >
                            <span
                              className="acc-title-icon"
                              style={{
                                color:
                                  themeMode == "light" ? "#000000" : "#E3E3E3",
                              }}
                            >
                              Vision Accessibility
                            </span>

                            <img
                              src={
                                themeMode == "light"
                                  ? colorBlind === "normal"
                                    ? EyeOff
                                    : EyeOn
                                  : EyeWoff
                              }
                              alt=""
                              style={{
                                width: "30px",
                                height: "30px",
                                cursor: "pointer",
                              }}
                              onClick={handleBlindNess}
                            />
                          </div>
                        </div>

                        <Divider sx={{ my: 0.5 }} />

                        <div className="text-incremnt mt-2 px-3">
                          <div
                            className="d-flex"
                            style={{ justifyContent: "space-between" }}
                          >
                            <span
                              className="acc-title-icon"
                              style={{
                                color:
                                  themeMode == "light" ? "#000000" : "#E3E3E3",
                              }}
                            >
                              Change Theme
                            </span>

                            <FormControlLabel
                              control={
                                <MaterialUISwitch
                                  onChange={handleToggle}
                                  checked={themeMode === "light" ? true : false}
                                />
                              }
                            />
                          </div>
                        </div>
                      </StyledMenu>

                      <div
                        className={
                          themeMode === "dark" ? "icon-bg-dark" : "icon-bg"
                        }
                        style={{
                          height: "30px",
                          width: "30px",
                          padding: "17px",
                          marginTop: "5px",
                        }}
                      >
                        <img
                          src={
                            themeMode === "light" ? Accnoument : AccnoumentWhite
                          }
                          alt=""
                          onClick={handleClickNoti}
                        />

                        <StyledMenuNotification
                          style={{
                            filter:
                              colorBlind === "normal"
                                ? normalTheme.filter
                                : blindTheme.filter,
                          }}
                          id="demo-customized-menu"
                          MenuListProps={{
                            "aria-labelledby": "demo-customized-button",
                          }}
                          anchorEl={anchorElNoti}
                          open={openNoti}
                          onClose={handleCloseNoti}
                        >
                          <div
                            className="d-flex px-4 my-2"
                            style={{ justifyContent: "space-between" }}
                          >
                            <h5
                              className="annocument-title"
                              style={{
                                color:
                                  themeMode == "light" ? "#000000" : "#E3E3E3",
                              }}
                            >
                              Notifications
                            </h5>
                            <span
                              className="annocument-mark"
                              style={{
                                cursor: "pointer",
                                color:
                                  themeMode == "light" ? "#000000" : "#E3E3E3",
                              }}
                            >
                              Mark as all read
                            </span>
                          </div>

                          <Divider sx={{ my: 0.5 }} />
                          {NotificationsData.map((item, index) => {
                            return (
                              <>
                                <div
                                  className="d-flex px-4 align-items-center my-3"
                                  style={{
                                    justifyContent: "space-between",
                                    gap: "15px",
                                    cursor: "pointer",
                                  }} // Adjust spacing
                                >
                                  {/* Notification Icon */}
                                  <img
                                    src={EpzaLogo}
                                    alt=""
                                    style={{
                                      width: "30px",
                                      height: "30px",
                                      flexShrink: 0,
                                    }}
                                  />

                                  {/* Announcement Content */}
                                  <div style={{ flex: 1 }}>
                                    {" "}
                                    {/* Takes remaining space */}
                                    <h5
                                      className="annocument-heading"
                                      style={{
                                        color:
                                          themeMode == "light"
                                            ? "#000000"
                                            : "#E3E3E3",
                                      }}
                                    >
                                      {item.title}
                                    </h5>
                                    <p
                                      className="annocument-para"
                                      style={{
                                        color:
                                          themeMode == "light"
                                            ? "#666666"
                                            : "#f6f6f6",
                                      }}
                                    >
                                      {item.description}
                                    </p>
                                  </div>

                                  {/* Time Indicator */}
                                  <span
                                    className="annocument-para"
                                    style={{
                                      flexShrink: 0,
                                      color:
                                        themeMode == "light"
                                          ? "#666666"
                                          : "#f6f6f6",
                                    }}
                                  >
                                    {" "}
                                    {item.date}
                                  </span>
                                </div>

                                {index !== NotificationsData.length - 1 && (
                                  <Divider sx={{ my: 0.5 }} />
                                )}
                              </>
                            );
                          })}
                        </StyledMenuNotification>
                      </div>
                      <div
                        className={
                          themeMode === "dark" ? "icon-bg-dark" : "icon-bg"
                        }
                        style={{
                          height: "30px",
                          width: "30px",
                          padding: "17px",
                          marginTop: "5px",
                        }}
                      >
                        <img
                          src={themeMode === "light" ? news : newsWhite}
                          alt=""
                          onClick={handleClickNews}
                        />
                        <StyledMenuNotification
                          style={{
                            filter:
                              colorBlind === "normal"
                                ? normalTheme.filter
                                : blindTheme.filter,
                          }}
                          id="demo-customized-menu"
                          MenuListProps={{
                            "aria-labelledby": "demo-customized-button",
                          }}
                          anchorEl={anchorElNews}
                          open={openNews}
                          onClose={handleCloseNews}
                        >
                          <div
                            className="d-flex px-4 my-2"
                            style={{ justifyContent: "space-between" }}
                          >
                            <h5
                              className="annocument-title"
                              style={{
                                color:
                                  themeMode == "light" ? "#000000" : "#E3E3E3",
                              }}
                            >
                              EPZA Latest News
                            </h5>
                            <span
                              className="annocument-mark"
                              style={{
                                cursor: "pointer",
                                color:
                                  themeMode == "light" ? "#000000" : "#E3E3E3",
                              }}
                            >
                              Mark as all read
                            </span>
                          </div>

                          <Divider sx={{ my: 0.5 }} />
                          {LatestNewsData.map((item, index) => {
                            return (
                              <>
                                <div
                                  className="d-flex px-4 align-items-center my-3"
                                  style={{
                                    justifyContent: "space-between",
                                    gap: "15px",
                                    cursor: "pointer",
                                  }} // Adjust spacing
                                >
                                  {/* Notification Icon */}
                                  <img
                                    src={EpzaLogo}
                                    alt=""
                                    style={{
                                      width: "30px",
                                      height: "30px",
                                      flexShrink: 0,
                                    }}
                                  />

                                  {/* Announcement Content */}
                                  <div style={{ flex: 1 }}>
                                    {" "}
                                    {/* Takes remaining space */}
                                    <h5
                                      className="annocument-heading"
                                      style={{
                                        color:
                                          themeMode == "light"
                                            ? "#000000"
                                            : "#E3E3E3",
                                      }}
                                    >
                                      {item.title}
                                    </h5>
                                    <p
                                      className="annocument-para"
                                      style={{
                                        color:
                                          themeMode == "light"
                                            ? "#666666"
                                            : "#f6f6f6",
                                      }}
                                    >
                                      {item.description}
                                    </p>
                                  </div>

                                  {/* Time Indicator */}
                                  <span
                                    className="annocument-para"
                                    style={{
                                      flexShrink: 0,
                                      color:
                                        themeMode == "light"
                                          ? "#666666"
                                          : "#f6f6f6",
                                    }}
                                  >
                                    {" "}
                                    {item.date}
                                  </span>
                                </div>

                                {index !== LatestNewsData.length - 1 && (
                                  <Divider sx={{ my: 0.5 }} />
                                )}
                              </>
                            );
                          })}
                        </StyledMenuNotification>
                      </div>
                      <div
                        className={
                          themeMode === "dark" ? "icon-bg-dark" : "icon-bg"
                        }
                        style={{
                          height: "30px",
                          width: "30px",
                          padding: "17px",
                          marginTop: "5px",
                        }}
                      >
                        <img
                          src={
                            themeMode === "light"
                              ? Notification
                              : NotificationWhite
                          }
                          alt=""
                          onClick={handleClickAnnoc}
                        />
                        {NotificationsData.length > 0 && (
                          <span className="header-bell-badge">
                            {NotificationsData.length}
                          </span>
                        )}

                        <StyledMenuNotification
                          style={{
                            filter:
                              colorBlind === "normal"
                                ? normalTheme.filter
                                : blindTheme.filter,
                          }}
                          id="demo-customized-menu"
                          MenuListProps={{
                            "aria-labelledby": "demo-customized-button",
                          }}
                          anchorEl={anchorElAnnoc}
                          open={openAnnoc}
                          onClose={handleCloseAnnoc}
                        >
                          <div
                            className="d-flex px-4 my-2"
                            style={{ justifyContent: "space-between" }}
                          >
                            <h5
                              className="annocument-title"
                              style={{
                                color:
                                  themeMode == "light" ? "#000000" : "#E3E3E3",
                              }}
                            >
                              Announcement
                            </h5>
                            <span
                              className="annocument-mark"
                              style={{
                                cursor: "pointer",
                                color:
                                  themeMode == "light" ? "#000000" : "#E3E3E3",
                              }}
                            >
                              Mark as all read
                            </span>
                          </div>

                          <Divider sx={{ my: 0.5 }} />
                          {AnnouncementData.map((item, index) => {
                            return (
                              <>
                                <div
                                  className="d-flex px-4 align-items-center my-3"
                                  style={{
                                    justifyContent: "space-between",
                                    gap: "15px",
                                    cursor: "pointer",
                                  }} // Adjust spacing
                                >
                                  {/* Notification Icon */}
                                  <img
                                    src={NotificationLogo}
                                    alt=""
                                    style={{
                                      width: "45px",
                                      height: "40px",
                                      flexShrink: 0,
                                    }}
                                  />

                                  {/* Announcement Content */}
                                  <div style={{ flex: 1 }}>
                                    {" "}
                                    {/* Takes remaining space */}
                                    <h5
                                      className="annocument-heading"
                                      style={{
                                        color:
                                          themeMode == "light"
                                            ? "#000000"
                                            : "#E3E3E3",
                                      }}
                                    >
                                      {item.title}
                                    </h5>
                                    <p
                                      className="annocument-para"
                                      style={{
                                        color:
                                          themeMode == "light"
                                            ? "#666666"
                                            : "#f6f6f6",
                                      }}
                                    >
                                      {item.description}
                                    </p>
                                  </div>

                                  {/* Time Indicator */}
                                  <span
                                    className="annocument-para"
                                    style={{
                                      flexShrink: 0,
                                      color:
                                        themeMode == "light"
                                          ? "#666666"
                                          : "#f6f6f6",
                                    }}
                                  >
                                    {" "}
                                    {item.date}
                                  </span>
                                </div>

                                {index !== AnnouncementData.length - 1 && (
                                  <Divider sx={{ my: 0.5 }} />
                                )}
                              </>
                            );
                          })}
                        </StyledMenuNotification>
                      </div>

                      <div
                        className="d-flex position-relative"
                        style={{ alignItems: "center", cursor: "pointer" }}
                        onClick={handleClick1x}
                      >
                        <div className="profile-info">
                          <div className="avatar">
                            {user?.userName
                              ?.split(" ")
                              .map((word) => word.charAt(0))
                              .join("")
                              .slice(0, 2)}
                          </div>
                        </div>
                        {/* <div className="active-dot"></div> */}
                        {isProfileNameDisable && (
                          <div className="d-flex align-items-start justify-content-center">
                            <div className="d-flex flex-column">
                              <span className="username ms-2">
                                {user?.userName?.length > 18
                                  ? `${user.userName.slice(0, 18)}...`
                                  : user?.userName}
                              </span>
                              <span
                                className="designation ms-2"
                                style={{
                                  ...(themeMode === "light"
                                    ? { color: "rgba(0, 0, 0, 0.6)" }
                                    : { color: "#E3E3E3" }),
                                }}
                              >
                                {user?.role === "gm"
                                  ? "General Manager"
                                  : user?.role === "am"
                                    ? "Assistant Manager"
                                    : user?.role === "manager"
                                      ? "Manager"
                                      : user?.role}
                              </span>
                            </div>
                            <span style={{ marginLeft: "10px" }}>
                              <img
                                src={
                                  themeMode === "light"
                                    ? ExpandDownIcon
                                    : ExpandDownIconWhite
                                }
                                alt="icon"
                                style={{ width: "16px", height: "16px" }}
                              />
                            </span>
                          </div>
                        )}
                        <p className="login-number ms-3"></p>
                      </div>

                      <Menu
                        anchorEl={anchorEl1x}
                        id="account-menu"
                        open={open1x}
                        onClose={handleClose1x}
                        onClick={handleClose1x}
                        slotProps={{
                          paper: {
                            elevation: 0,
                            sx: {
                              overflow: "visible",
                              filter:
                                "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                              backgroundColor:
                                themeMode === "dark" ? "#2f2e2e" : "",
                              color: themeMode === "dark" ? "white" : "",
                              mt: 1.5,
                              "& .MuiAvatar-root": {
                                width: 32,
                                height: 32,
                                ml: -0.5,
                                mr: 1,
                              },
                              "&::before": {
                                content: '""',
                                display: "block",
                                position: "absolute",
                                top: 0,
                                right: 14,
                                width: 10,
                                height: 10,
                                //  bgcolor: "#ffffff1a",
                                bgcolor:
                                  themeMode === "dark"
                                    ? "#2f2e2e"
                                    : "background.paper",
                                transform: "translateY(-50%) rotate(45deg)",
                                zIndex: 0,
                              },
                            },
                          },
                        }}
                        transformOrigin={{
                          horizontal: "right",
                          vertical: "top",
                        }}
                        anchorOrigin={{
                          horizontal: "right",
                          vertical: "bottom",
                        }}
                      >
                        <MenuItem
                          onClick={() => navigate("/profile-setting")}
                          sx={{
                            "&:hover": {
                              backgroundColor:
                                themeMode === "dark" ? "#3b3939ff" : "", // row hover bg
                            },
                          }}
                        >
                          <ListItemIcon>
                            <Settings
                              fontSize="small"
                              sx={{
                                color: themeMode === "dark" ? "#f6f6f6" : "",
                              }}
                            />
                          </ListItemIcon>
                          Profile Setting
                        </MenuItem>
                        <MenuItem
                          onClick={handleLogx}
                          sx={{
                            "&:hover": {
                              backgroundColor:
                                themeMode === "dark" ? "#3b3939ff" : "", // row hover bg
                            },
                          }}
                        >
                          <ListItemIcon>
                            <Logout
                              fontSize="small"
                              sx={{
                                color: themeMode === "dark" ? "#f6f6f6" : "",
                              }}
                            />
                          </ListItemIcon>
                          Logout
                        </MenuItem>
                      </Menu>
                    </div>
                  </div>
                </Box>
              </>
            )}
          </div>
        </Col>
        {!isMobile && !isMidHeaderSize && !isSmallHeaderSize && (
          <Col xl={8} lg={8} md={6} sm={12}>
            <div className="d-flex justify-content-end">
              <div className="d-flex " style={{ gap: "14px" }}>
                <div
                  className={themeMode === "dark" ? "icon-bg-dark" : "icon-bg"}
                  onClick={handleClick}
                >
                  <img
                    src={
                      themeMode === "light" ? Accesability : AccesabilityWhite
                    }
                    alt=""
                  />
                </div>

                <StyledMenu
                  style={{
                    filter:
                      colorBlind === "normal"
                        ? normalTheme.filter
                        : blindTheme.filter,
                  }}
                  id="demo-customized-menu"
                  MenuListProps={{
                    "aria-labelledby": "demo-customized-button",
                  }}
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                >
                  <span
                    className="accessibiity-title px-3"
                    style={{
                      color: themeMode == "light" ? "#000000" : "#E3E3E3",
                    }}
                  >
                    Accessibility
                  </span>

                  <div className="text-incremnt px-3">
                    <span
                      style={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}
                    >
                      Text Size
                    </span>
                    <div className="d-flex mb-2 align-items-center">
                      {/* Decrement Button */}
                      <img
                        src={themeMode == "light" ? Decrement : DecrementW}
                        alt="Decrement"
                        style={{
                          cursor: textDisable2 ? "not-allowed" : "pointer",
                          filter: textDisable2
                            ? "grayscale(100%) opacity(0.5)"
                            : "none",
                          width: "25px",
                          height: "25px",
                        }}
                        className="me-3"
                        onClick={!textDisable2 ? handleDecrement : null}
                      />

                      {/* Slider Component */}
                      <Slider
                        track="inverted"
                        aria-labelledby="track-inverted-slider"
                        value={value}
                        marks={marks}
                        min={0}
                        max={3}
                        step={1}
                        sx={{
                          "& .MuiSlider-track": { color: "#1976D2" },
                          "& .MuiSlider-thumb": { color: "#1976D2" },
                          "& .MuiSlider-rail": { color: "#E5F2FF" },
                          "& .MuiSlider-mark": {
                            backgroundColor: "#1976D2",
                            width: "4px",
                            height: "4px",
                            borderRadius: "50%",
                          },
                          "& .MuiSlider-markLabel": {
                            color: "white",
                            fontSize: "14px",
                          },
                        }}
                      />

                      {/* Increment Button */}
                      <img
                        src={themeMode == "light" ? Increment : IncrementW}
                        alt="Increment"
                        style={{
                          cursor: textDisable1 ? "not-allowed" : "pointer",
                          filter: textDisable1
                            ? "grayscale(100%) opacity(0.5)"
                            : "none",
                          width: "40px",
                          height: "40px",
                        }}
                        className="ms-3"
                        onClick={!textDisable1 ? handleIncrement : null}
                      />
                    </div>
                  </div>
                  <Divider sx={{ my: 0.5 }} />
                  <div className="text-incremnt my-2 px-3">
                    <div
                      className="d-flex "
                      style={{ justifyContent: "space-between" }}
                    >
                      <span
                        className="acc-title-icon"
                        style={{
                          color: themeMode == "light" ? "#000000" : "#E3E3E3",
                        }}
                      >
                        Listen
                      </span>

                      <img
                        src={
                          themeMode == "light"
                            ? !isTextToSpeechEnabled
                              ? VolumeOff
                              : VolumeOn
                            : VolumeWoff
                        }
                        alt=""
                        style={{
                          width: "40px",
                          height: "40px",
                          cursor: "pointer",
                        }}
                        onClick={handleVoice}
                      />
                    </div>
                  </div>

                  <Divider sx={{ my: 0.5 }} />

                  <div className="text-incremnt my-2 px-3">
                    <div
                      className="d-flex"
                      style={{ justifyContent: "space-between" }}
                    >
                      <span
                        className="acc-title-icon"
                        style={{
                          color: themeMode == "light" ? "#000000" : "#E3E3E3",
                        }}
                      >
                        Vision Accessibility
                      </span>

                      <img
                        src={
                          themeMode == "light"
                            ? colorBlind === "normal"
                              ? EyeOff
                              : EyeOn
                            : EyeWoff
                        }
                        alt=""
                        style={{
                          width: "40px",
                          height: "40px",
                          cursor: "pointer",
                        }}
                        onClick={handleBlindNess}
                      />
                    </div>
                  </div>

                  <Divider sx={{ my: 0.5 }} />

                  <div className="text-incremnt mt-2 px-3">
                    <div
                      className="d-flex"
                      style={{ justifyContent: "space-between" }}
                    >
                      <span
                        className="acc-title-icon"
                        style={{
                          color: themeMode == "light" ? "#000000" : "#E3E3E3",
                        }}
                      >
                        Change Theme
                      </span>

                      <FormControlLabel
                        control={
                          <MaterialUISwitch
                            onChange={handleToggle}
                            checked={themeMode === "light" ? true : false}
                          />
                        }
                      />
                    </div>
                  </div>
                </StyledMenu>

                <div
                  className={themeMode === "dark" ? "icon-bg-dark" : "icon-bg"}
                >
                  <img
                    src={themeMode === "light" ? Accnoument : AccnoumentWhite}
                    alt=""
                    onClick={handleClickNoti}
                  />

                  <StyledMenuNotification
                    style={{
                      filter:
                        colorBlind === "normal"
                          ? normalTheme.filter
                          : blindTheme.filter,
                    }}
                    id="demo-customized-menu"
                    MenuListProps={{
                      "aria-labelledby": "demo-customized-button",
                    }}
                    anchorEl={anchorElNoti}
                    open={openNoti}
                    onClose={handleCloseNoti}
                  >
                    <div
                      className="d-flex px-4 my-2"
                      style={{ justifyContent: "space-between" }}
                    >
                      <h5
                        className="annocument-title"
                        style={{
                          color: themeMode == "light" ? "#000000" : "#E3E3E3",
                        }}
                      >
                        Notifications
                      </h5>
                      <span
                        className="annocument-mark"
                        style={{
                          cursor: "pointer",
                          color: themeMode == "light" ? "#000000" : "#E3E3E3",
                        }}
                      >
                        Mark as all read
                      </span>
                    </div>

                    <Divider sx={{ my: 0.5 }} />
                    {NotificationsData.map((item, index) => {
                      return (
                        <>
                          <div
                            className="d-flex px-4 align-items-center my-3"
                            style={{
                              justifyContent: "space-between",
                              gap: "15px",
                              cursor: "pointer",
                            }} // Adjust spacing
                          >
                            {/* Notification Icon */}
                            <img
                              src={EpzaLogo}
                              alt=""
                              style={{
                                width: "40px",
                                height: "40px",
                                flexShrink: 0,
                              }}
                            />

                            {/* Announcement Content */}
                            <div style={{ flex: 1 }}>
                              {" "}
                              {/* Takes remaining space */}
                              <h5
                                className="annocument-heading"
                                style={{
                                  color:
                                    themeMode == "light"
                                      ? "#000000"
                                      : "#E3E3E3",
                                }}
                              >
                                {item.title}
                              </h5>
                              <p
                                className="annocument-para"
                                style={{
                                  color:
                                    themeMode == "light"
                                      ? "#666666"
                                      : "#f6f6f6",
                                }}
                              >
                                {item.description}
                              </p>
                            </div>

                            {/* Time Indicator */}
                            <span
                              className="annocument-para"
                              style={{
                                flexShrink: 0,
                                color:
                                  themeMode == "light" ? "#666666" : "#f6f6f6",
                              }}
                            >
                              {" "}
                              {item.date}
                            </span>
                          </div>

                          {index !== NotificationsData.length - 1 && (
                            <Divider sx={{ my: 0.5 }} />
                          )}
                        </>
                      );
                    })}
                  </StyledMenuNotification>
                </div>
                <div
                  className={themeMode === "dark" ? "icon-bg-dark" : "icon-bg"}
                >
                  <img
                    src={themeMode === "light" ? news : newsWhite}
                    alt=""
                    onClick={handleClickNews}
                  />
                  <StyledMenuNotification
                    style={{
                      filter:
                        colorBlind === "normal"
                          ? normalTheme.filter
                          : blindTheme.filter,
                    }}
                    id="demo-customized-menu"
                    MenuListProps={{
                      "aria-labelledby": "demo-customized-button",
                    }}
                    anchorEl={anchorElNews}
                    open={openNews}
                    onClose={handleCloseNews}
                  >
                    <div
                      className="d-flex px-4 my-2"
                      style={{ justifyContent: "space-between" }}
                    >
                      <h5
                        className="annocument-title"
                        style={{
                          color: themeMode == "light" ? "#000000" : "#E3E3E3",
                        }}
                      >
                        EPZA Latest News
                      </h5>
                      <span
                        className="annocument-mark"
                        style={{
                          cursor: "pointer",
                          color: themeMode == "light" ? "#000000" : "#E3E3E3",
                        }}
                      >
                        Mark as all read
                      </span>
                    </div>

                    <Divider sx={{ my: 0.5 }} />
                    {LatestNewsData.map((item, index) => {
                      return (
                        <>
                          <div
                            className="d-flex px-4 align-items-center my-3"
                            style={{
                              justifyContent: "space-between",
                              gap: "15px",
                              cursor: "pointer",
                            }} // Adjust spacing
                          >
                            {/* Notification Icon */}
                            <img
                              src={EpzaLogo}
                              alt=""
                              style={{
                                width: "40px",
                                height: "40px",
                                flexShrink: 0,
                              }}
                            />

                            {/* Announcement Content */}
                            <div style={{ flex: 1 }}>
                              {" "}
                              {/* Takes remaining space */}
                              <h5
                                className="annocument-heading"
                                style={{
                                  color:
                                    themeMode == "light"
                                      ? "#000000"
                                      : "#E3E3E3",
                                }}
                              >
                                {item.title}
                              </h5>
                              <p
                                className="annocument-para"
                                style={{
                                  color:
                                    themeMode == "light"
                                      ? "#666666"
                                      : "#f6f6f6",
                                }}
                              >
                                {item.description}
                              </p>
                            </div>

                            {/* Time Indicator */}
                            <span
                              className="annocument-para"
                              style={{
                                flexShrink: 0,
                                color:
                                  themeMode == "light" ? "#666666" : "#f6f6f6",
                              }}
                            >
                              {" "}
                              {item.date}
                            </span>
                          </div>

                          {index !== LatestNewsData.length - 1 && (
                            <Divider sx={{ my: 0.5 }} />
                          )}
                        </>
                      );
                    })}
                  </StyledMenuNotification>
                </div>
                <div
                  className={themeMode === "dark" ? "icon-bg-dark" : "icon-bg"}
                >
                  <img
                    src={
                      themeMode === "light" ? Notification : NotificationWhite
                    }
                    alt=""
                    onClick={handleClickAnnoc}
                  />
                  <StyledMenuNotification
                    style={{
                      filter:
                        colorBlind === "normal"
                          ? normalTheme.filter
                          : blindTheme.filter,
                    }}
                    id="demo-customized-menu"
                    MenuListProps={{
                      "aria-labelledby": "demo-customized-button",
                    }}
                    anchorEl={anchorElAnnoc}
                    open={openAnnoc}
                    onClose={handleCloseAnnoc}
                  >
                    <div
                      className="d-flex px-4 my-2"
                      style={{ justifyContent: "space-between" }}
                    >
                      <h5
                        className="annocument-title"
                        style={{
                          color: themeMode == "light" ? "#000000" : "#E3E3E3",
                        }}
                      >
                        Announcement
                      </h5>
                      <span
                        className="annocument-mark"
                        style={{
                          cursor: "pointer",
                          color: themeMode == "light" ? "#000000" : "#E3E3E3",
                        }}
                      >
                        Mark as all read
                      </span>
                    </div>

                    <Divider sx={{ my: 0.5 }} />
                    {AnnouncementData.map((item, index) => {
                      return (
                        <>
                          <div
                            className="d-flex px-4 align-items-center my-3"
                            style={{
                              justifyContent: "space-between",
                              gap: "15px",
                              cursor: "pointer",
                            }} // Adjust spacing
                          >
                            {/* Notification Icon */}
                            <img
                              src={NotificationLogo}
                              alt=""
                              style={{
                                width: "40px",
                                height: "40px",
                                flexShrink: 0,
                              }}
                            />

                            {/* Announcement Content */}
                            <div style={{ flex: 1 }}>
                              {" "}
                              {/* Takes remaining space */}
                              <h5
                                className="annocument-heading"
                                style={{
                                  color:
                                    themeMode == "light"
                                      ? "#000000"
                                      : "#E3E3E3",
                                }}
                              >
                                {item.title}
                              </h5>
                              <p
                                className="annocument-para"
                                style={{
                                  color:
                                    themeMode == "light"
                                      ? "#666666"
                                      : "#f6f6f6",
                                }}
                              >
                                {item.description}
                              </p>
                            </div>

                            {/* Time Indicator */}
                            <span
                              className="annocument-para"
                              style={{
                                flexShrink: 0,
                                color:
                                  themeMode == "light" ? "#666666" : "#f6f6f6",
                              }}
                            >
                              {" "}
                              {item.date}
                            </span>
                          </div>

                          {index !== AnnouncementData.length - 1 && (
                            <Divider sx={{ my: 0.5 }} />
                          )}
                        </>
                      );
                    })}
                  </StyledMenuNotification>
                </div>

                <div
                  className="d-flex position-relative"
                  style={{ alignItems: "center", cursor: "pointer" }}
                  onClick={handleClick1x}
                >
                  <div className="profile-info">
                    <div className="avatar">
                      {user?.userName
                        ?.split(" ")
                        .map((word) => word.charAt(0))
                        .join("")
                        .slice(0, 2)}
                    </div>
                  </div>
                  {/* <div className="active-dot"></div> */}
                  {isProfileNameDisable && (
                    <div className="d-flex align-items-start justify-content-center">
                      <div className="d-flex flex-column">
                        <span className="username ms-2">
                          {user?.userName?.length > 18
                            ? `${user.userName.slice(0, 18)}...`
                            : user?.userName}
                        </span>
                        <span
                          className="designation ms-2"
                          style={{
                            ...(themeMode === "light"
                              ? { color: "rgba(0, 0, 0, 0.6)" }
                              : { color: "#E3E3E3" }),
                          }}
                        >
                          {user?.role === "gm"
                            ? "General Manager"
                            : user?.role === "am"
                              ? "Assistant Manager"
                              : user?.role === "manager"
                                ? "Manager"
                                : user?.role}
                        </span>
                      </div>
                      <span style={{ marginLeft: "10px" }}>
                        <img
                          src={
                            themeMode === "light"
                              ? ExpandDownIcon
                              : ExpandDownIconWhite
                          }
                          alt="icon"
                          style={{ width: "16px", height: "16px" }}
                        />
                      </span>
                    </div>
                  )}
                  <p className="login-number ms-3"></p>
                </div>

                <Menu
                  anchorEl={anchorEl1x}
                  id="account-menu"
                  open={open1x}
                  onClose={handleClose1x}
                  onClick={handleClose1x}
                  slotProps={{
                    paper: {
                      elevation: 0,
                      sx: {
                        overflow: "visible",
                        filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                        backgroundColor: themeMode === "dark" ? "#2f2e2e" : "",
                        color: themeMode === "dark" ? "white" : "",
                        mt: 1.5,
                        "& .MuiAvatar-root": {
                          width: 32,
                          height: 32,
                          ml: -0.5,
                          mr: 1,
                        },
                        "&::before": {
                          content: '""',
                          display: "block",
                          position: "absolute",
                          top: 0,
                          right: 14,
                          width: 10,
                          height: 10,
                          //  bgcolor: "#ffffff1a",
                          bgcolor:
                            themeMode === "dark"
                              ? "#2f2e2e"
                              : "background.paper",
                          transform: "translateY(-50%) rotate(45deg)",
                          zIndex: 0,
                        },
                      },
                    },
                  }}
                  transformOrigin={{ horizontal: "right", vertical: "top" }}
                  anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                >
                  <MenuItem
                    onClick={() => navigate("/profile-setting")}
                    sx={{
                      "&:hover": {
                        backgroundColor:
                          themeMode === "dark" ? "#3b3939ff" : "", // row hover bg
                      },
                    }}
                  >
                    <ListItemIcon>
                      <Settings
                        fontSize="small"
                        sx={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}
                      />
                    </ListItemIcon>
                    Profile Setting
                  </MenuItem>
                  <MenuItem
                    onClick={handleLogx}
                    sx={{
                      "&:hover": {
                        backgroundColor:
                          themeMode === "dark" ? "#3b3939ff" : "", // row hover bg
                      },
                    }}
                  >
                    <ListItemIcon>
                      <Logout
                        fontSize="small"
                        sx={{ color: themeMode === "dark" ? "#f6f6f6" : "" }}
                      />
                    </ListItemIcon>
                    Logout
                  </MenuItem>
                </Menu>
              </div>
            </div>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default Header;
