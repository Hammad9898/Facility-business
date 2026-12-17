// components/CustomDatePicker.jsx

import * as React from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

export default function CustomDatePicker({ label, value, onChange, placeholder, minDate, maxDate, sx = {} }) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={label}
        value={value}
        onChange={onChange}
        minDate={minDate}
        maxDate={maxDate}
        slotProps={{
          textField: {
            placeholder,
            fullWidth: true,
            size: 'small',
            InputProps: {
              style: { textAlign: 'center' },
            },
          },
        }}
        sx={sx}
      />
    </LocalizationProvider>
  );
}
