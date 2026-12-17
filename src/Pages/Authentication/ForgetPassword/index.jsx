import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Grid2 } from "@mui/material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNotifications } from "@toolpad/core";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import { getIp } from "../../../api/getIp";
import Logo from "../../../assets/images/logo.png";
import InputTextField from "../../../components/elements/InputTextField";
import "../index.css";
import { forgetPassword } from "../../../api/api";

const ForgetPassword = () => {
  const [block, setBlock] = useState(false);
  const SignInScheme = yup.object().shape({
    email: yup
      .string()
      .email("Invalid email format")
      .required("Email is required"),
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
    mutate: ForgetPasswordMutation,
    isLoading,
    isError,
    isSuccess,
  } = useMutation({
    mutationFn: forgetPassword,

    onSuccess: ({ data }) => {
      if (data.statusCode === "200") {
        //  dispatch(handleLogin(data.data));
        //   navigate("/login");
        setBlock(true);
        notifaction.show(data.message, {
          severity: "success",
        });
        reset();
      } else {
        notifaction.show(data.message, {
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
      };

      ForgetPasswordMutation(payload, {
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
        <div className="vertical-line me-2"></div>
        <div className="my-auto">
          <span className="logo-title">EXPORT PROGRESS</span>
          <h3 className="logo-desc">EXPORT PROCESS ZONES AUTHORITY</h3>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="py-3">
          <h5 className="from-title">Forget Password</h5>
          <p className="from-desc">
            Please enter your email address to request a password reset.
          </p>
        </div>
        <Grid2 container>
          <InputTextField
            control={control}
            error={errors.email}
            name="email"
            label="Email"
            type="email"
          />
        </Grid2>

        <Button
          size="large"
          variant="contained"
          disabled={block}
          type="submit"
          sx={{
            width: "100%",
            backgroundColor: "#23408E",
            padding: loading ? "20px 0" : "10px 0",
          }}
        >
          {loading || isLoading ? (
            <span className="spinner-border spinner-border-sm"></span>
          ) : (
            <span>Request Password</span>
          )}
        </Button>
        <div className="py-3 text-center">
          <p className="already-title">
            Remember your password?
            <span className="mx-1" onClick={() => navigate("/login")}>
              <u>Sign In</u>
            </span>
          </p>
        </div>
      </form>
    </>
  );
};

export default ForgetPassword;
