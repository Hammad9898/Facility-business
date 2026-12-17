import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Grid2, Typography } from "@mui/material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import * as yup from "yup";
import { login } from "../../../api/api";
import { getIp } from "../../../api/getIp";
import Logo from "../../../assets/images/logo.png";
import InputPasswordField from "../../../components/elements/InputPasswordField";
import InputTextField from "../../../components/elements/InputTextField";
import { handleLogin } from "../../../redux/authSlice";
import "../index.css";
import { encryptPayload } from "../../../helper/encryptPayload";
import { getDepartmentDashboardPath } from "../../../utils/departmentAccess";
const Login = () => {
  const SignInScheme = yup.object().shape({
    email: yup
      .string()
      .email("Invalid email format")
      .required("Email is required"),
    password: yup.string().required("Password is required"),
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const notifaction = useNotifications();
  const dispatch = useDispatch();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(SignInScheme),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const {
    data: response,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["ip"],
    queryFn: getIp,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const {
    mutate: SignInMutation,
    isLoading,
    isError,
    isSuccess,
  } = useMutation({
    mutationFn: login,

    onSuccess: ({ data }) => {
      if (data.statusCode === "200") {
        console.log(data?.data, "asfasf");
        dispatch(handleLogin(data.data));
        navigate(getDepartmentDashboardPath(data.data?.departmentName), {
          replace: true,
        });
      } else {
        console.log(data?.message, "what is this");

        notifaction.show(data?.message, {
          severity: "error",
        });
      }
    },
    onError: (error) => {
      notifaction.show(error.response.data.title, {
        severity: "error",
      });
    },
  });

  const onSubmit = (data) => {
    if (data) {
      setLoading(true);
      const payload = {
        email: data.email,
        password: data.password,
        wanIp: response?.data?.ip,
        header: response?.data?.browserInfo,
        isBusiness: true,
      };
      const encryptedData = encryptPayload(payload);

      SignInMutation(encryptedData, {
        onSettled: () => {
          setLoading(false);
        },
      });
      // const desdata = decrypt(encryptedData);
    }
  };
  return (
    <>
      <div className="d-flex">
        <img src={Logo} alt="logo" className="logo-img me-3" />
        <div className=" me-2" style={{
          width: "4px",
          backgroundColor: "#00c7be",
          marginTop: "10px",
          borderRadius: "20px",
        }}></div>
        <div className="my-auto">
          <span className="logo-title">EXPORT PROGRESS</span>
          <h3 className="logo-desc">EXPORT PROCESS ZONES AUTHORITY</h3>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="py-3">
          <h5 className="from-title">Signin</h5>
        </div>
        <Grid2 container>
          <InputTextField
            disable={false}
            control={control}
            error={errors.email}
            name="email"
            label="Email"
            type="email"
          />

          <InputPasswordField
            control={control}
            error={errors.password}
            name="password"
            label="Password"
            fullWidth
            size="small"
            type="password"
          />
        </Grid2>
        <Button
          size="large"
          variant="contained"
          type="submit"
          disabled={loading || isLoading}
          sx={{
            width: "100%",
            backgroundColor: "#23408E",
            padding: loading ? "20px 0" : "10px 0",
            borderRadius: "8px",
          }}
        >
          {loading || isLoading ? (
            <span className="spinner-border spinner-border-sm"></span>
          ) : (
            <span>Sign in</span>
          )}
        </Button>
        <Typography variant="body2" className="forget-title">
          Forgot your password? Contact <a href="mailto:admin@epza.com">admin@epza.com</a> for
          assistance.
        </Typography>
      </form>
    </>
  );
};

export default Login;
