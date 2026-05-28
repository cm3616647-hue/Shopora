const Loader = () => {
  return (
    <div className="flex justify-center items-center h-[60vh]">
      
      <div className="flex flex-col items-center gap-4">
        
        {/* SPINNER */}
        <div className="loader"></div>

        {/* TEXT */}
        <h3 className="text-lg font-semibold text-gray-600 animate-pulse">
          Loading...
        </h3>

      </div>

      {/* ANIMATION */}
      <style>
        {`
          .loader {
            width: 50px;
            height: 50px;
            border: 5px solid #e5e7eb;
            border-top: 5px solid black;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }

          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Loader;