import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="animate-protected">
      {children}

      {/* ANIMATION STYLE */}
      <style>
        {`
          .animate-protected {
            animation: fadeZoomIn 0.5s ease-in-out;
          }

          @keyframes fadeZoomIn {
            from {
              opacity: 0;
              transform: scale(0.95) translateY(20px);
            }
            to {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
        `}
      </style>
    </div>
  );
};

export default ProtectedRoute;