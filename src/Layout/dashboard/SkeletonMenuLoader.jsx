import Skeleton from "@mui/material/Skeleton";
import PropTypes from "prop-types";

export const SkeletonMenuLoader = ({ count = 10 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          className="MenuItem"
          key={idx}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 15px",
          }}
        >
          <Skeleton variant="circular" width={24} height={24} />
          <Skeleton variant="text" width="60%" height={20} />
        </div>
      ))}
    </>
  );
};
SkeletonMenuLoader.propTypes = {
  count: PropTypes.number,
};
