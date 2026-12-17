import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";
import {useTheme} from '../../../context/theme'



export default function InputDatePicker({
  name,
  control,
  label,
  error,
  required = false,
  rules = {},
  sx = {},
}) {

  const theme = useTheme();
  const themeMode = theme.themeMode;
  
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <DatePicker
            sx={{ marginBottom: "30px", backgroundColor: themeMode === "dark" ? "#E5F2FF05" : "white", ...sx }}
            {...field}
            label={
              <span>
                {label}
                {required && <span style={{ color: "red" }}> *</span>}
              </span>
            }
            disabled={true}
            value={field.value || null}
            onChange={(date) => field.onChange(date)}
            slotProps={{
              textField: {
                fullWidth: true,
                size: "small",
                error: !!error,
                helperText: error ? error.message : "",
              },
            }}
          />
        )}
      />
    </LocalizationProvider>
  );
}