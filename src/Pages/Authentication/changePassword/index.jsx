import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Grid2 } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";
import * as yup from "yup";
import Logo from "../../../assets/images/logo.png";
import InputPasswordField from "../../../components/elements/InputPasswordField";
import "../index.css";
import { verifyOtp } from "../../../api/api";

const ChangePassword = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const email = queryParams.get("email");

  const token = queryParams.get("token");
  const resetScheme = yup.object().shape({
    newPassword: yup
      .string()
      .min(3, "Password must be at least 8 characters")
      // .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      //.matches(/[a-z]/, "Password must contain at least one lowercase letter")
      // .matches(/[0-9]/, "Password must contain at least one number")
      // .matches(
      //   /[@$!%*?&#]/,
      //   "Password must contain at least one special character"
      // )
      .required("New Password is required"),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("newPassword"), null], "Passwords must match")
      .required("Confirm Password is required"),
  });
  const navigate = useNavigate();
  const notifications = useNotifications();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(resetScheme),
    defaultValues: {},
  });

  const {
    mutate: verifyOtpMutation,
    isLoading, // This is the loading state
    isError,
    isSuccess,
  } = useMutation({
    mutationFn: verifyOtp,

    onSuccess: ({ data }) => {
      // console.log(data, "hhjj ");

      if (data.statusCode === "200") {
        console.log(data.data, "what is login responce");

        //  data.user.role = data.user.roles[0]?.name;
        // dispatch(handleLogin(data.data));

        //  navigate(redirectUriMap[data.user.role]);
        navigate("/login");

        notifications.show(data.message, {
          severity: "success",
        });
      } else {
        notifications.show(data.message, {
          severity: "error",
        });
        // console.log(response, "what is this error ");
      }
    },
    onError: (error) => {
      console.log(error, "what is this error ");
      notifications.show(error.response.data.message, {
        severity: "error",
      });
    },
  });

  // console.log(response.data, "what is this qu");

  const onSubmit = (data) => {
    // console.log(data, "data");

    const payload = {
      email: email,
      token: token,
      newPassword: data?.newPassword,
      confirmPassword: data?.confirmPassword,
    };

    setLoading(true);
    requestAnimationFrame(() => {
      verifyOtpMutation(payload, {
        onSettled: () => {
          setLoading(false);
        },
      });
    });
  };

  return (
    <>
      <div className="d-flex">
        <img src={Logo} alt="logo" className="logo-img me-3" />
        <div className="vertical-line me-2"></div>
        <div className="my-auto">
          <span className="logo-title">EXPORT PROGRESS</span>
          <h3 className="logo-desc">EXPORT PROCESS ZONES AUTHORITY</h3>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="py-3">
          <h5 className="from-title">Reset Password</h5>
          <p className="from-desc">
            Please enter your new password and confirm it to reset your account
            password.
          </p>
        </div>

        <Grid2 container>
          <InputPasswordField
            name="newPassword"
            control={control}
            label="New Password"
            type="password"
            required
            error={errors.newPassword}
            sx={{
              marginBottom: "30px",
            }}
          />
        </Grid2>

        <Grid2 container>
          <InputPasswordField
            name="confirmPassword"
            control={control}
            label="Confirm Password"
            type="password"
            required
            error={ errors.confirmPassword }
            sx={{
              marginBottom: "30px",
            }}
          />
        </Grid2>

        <Button
          type="submit"
          variant="contained"
          disabled={loading}
          sx={{
            width: "100%",
            //  padding: "10px 0",
            backgroundColor: "#23408E",
            padding: loading ? "20px 0" : "10px 0",
          }}
        >
          {loading ? <ClipLoader color="#fff" size={20} /> : "Reset Password"}
        </Button>

        <div className="py-3 text-center">
          <p className="already-title">
            Remember your password?
            <span className="mx-1" onClick={() => navigate("/login")}>
              <u> Sign In </u>
            </span>
          </p>
        </div>
      </form>
    </>
  );
};

export default ChangePassword;
