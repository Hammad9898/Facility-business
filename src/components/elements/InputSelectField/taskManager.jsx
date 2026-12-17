import { Add as AddIcon, Delete as DeleteIcon } from "@mui/icons-material";
import {
  Box,
  Button,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  TextField,
  Typography
} from "@mui/material";
import React from "react";
import { Controller } from "react-hook-form";
import { useSelector } from "react-redux";
import PropTypes from "prop-types";
const TaskManager = ({
  name,
  control,
  label,
  height = "80px",
  disable = false,
  placeholder = "Add new task",
  error,
  rules = {},
  required = false,
}) => {
  const [taskInput, setTaskInput] = React.useState("");
  return (
    <div>
      <span
        style={{
          fontSize: "16px",
          // height: "250PX",
          fontWeight: 500,
          marginBottom: "8px",
        }}
      >
        <p
          className="w-100"
          style={{
            height: height,
          }}
        >
          {label} {required && <span style={{ color: "red" }}>*</span>}
        </p>{" "}
      </span>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { onChange, value } }) => {
          const tasks = value ? value.split(",").filter(Boolean) : [];
          const handleAddTask = () => {
            if (taskInput.trim() !== "") {
              const newTasks = [...tasks, taskInput];
              onChange(newTasks.join(","));
              setTaskInput("");
            }
          };
          const handleRemoveTask = (index) => {
            const newTasks = tasks.filter((_, i) => i !== index);
            onChange(newTasks.join(","));
          };
          const handleKeyPress = (e) => {
            if (e.key === "Enter") {
              handleAddTask();
            }
          };
          return (
            <>
              {!disable && (
                <Box sx={{ display: "flex", gap: 1, marginBottom: 2 }}>
                  <TextField
                    error={!!error}
                    fullWidth
                    disabled={disable}
                    placeholder={placeholder}
                    variant="outlined"
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    sx={{
                      "& .MuiInputBase-root": {
                        height: 35,
                      },
                      "& .MuiInputBase-input": {
                        height: 30,
                        padding: "0 14px",
                      },
                    }}
                  />
                  <Button
                    disabled={disable || true}
                    sx={{
                      "& .MuiInputBase-root": {
                        height: 30,
                      },
                      "& .MuiInputBase-input": {
                        height: 30,
                        padding: "0 14px",
                      },
                    }}
                    size="small"
                    variant="contained"
                    color="primary"
                    onClick={handleAddTask}
                    startIcon={
                      <AddIcon
                        sx={{
                          fontSize: "12",
                        }}
                      />
                    }
                  >
                    Add
                  </Button>
                </Box>
              )}
              <List
                disabled={disable}
                sx={{
                  minHeight: "180PX",
                  border: 1,
                  borderColor: error ? "red" : "#CCC",
                  maxHeight: 180,
                  borderRadius: "5PX",
                  overflow: "auto",
                }}
              >
                {tasks.length === 0 ? (
                  <ListItem>
                    <ListItemText
                      primaryTypographyProps={{
                        fontSize: "12px",
                        textAlign:"center",
                        marginTop:"57px",
                        color:"lightgray"
                      }}
                      primary=" No Record "

                    />
                  </ListItem>
                ) : (
                  tasks
                    .map((taskItem, index) => (
                      <>
                        <ListItem
                          key={index}
                          secondaryAction={
                            true || !disable && (
                              <IconButton
                                edge="end"
                                aria-label="delete"
                                onClick={() => handleRemoveTask(index)}
                              >
                                <DeleteIcon
                                  color="error"
                                  sx={{ fontSize: "15px" }}
                                />
                              </IconButton>
                            )
                          }
                        >
                          <ListItemText
                            primaryTypographyProps={{
                              fontSize: "12px",
                            }}
                            primary={taskItem}
                          />
                        </ListItem>
                        <Divider className="w-100" sx={{ bgcolor: "#ccc" }} />
                      </>
                    ))
                    .reverse()
                )}
              </List>
              {/* <Box
                sx={{
                  marginTop: 2,
                  padding: 1,
                  backgroundColor: "#F5F5F5",
                  borderRadius: 1,
                }}
              >
                <Typography variant="body2" color="textSecondary">
                  Data string:
                </Typography>
                <Typography variant="body1" sx={{ wordBreak: "break-all" }}>
                  {value || "No tasks"}
                </Typography>
              </Box> */}
              {error && (
                <Typography
                  color="error"
                  variant="body1"
                  sx={{ fontSize: "11px", mt: 1, fontWeight: "400" }}
                >
                  {error.message}
                </Typography>
              )}
            </>
          );
        }}
      />
    </div>
  );
};
TaskManager.propTypes = {
  name: PropTypes.string.isRequired,
  control: PropTypes.object.isRequired,
  label: PropTypes.string.isRequired,
  height: PropTypes.string,
  disable: PropTypes.bool,
  placeholder: PropTypes.string,
  error: PropTypes.object,
  rules: PropTypes.object,
  required: PropTypes.bool,
};
export default TaskManager;