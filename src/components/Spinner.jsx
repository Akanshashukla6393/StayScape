const Spinner = () => {
  return (
    <div className="flex items-center justify-center min-h-[200px] w-full">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-gray-200 rounded-full animate-spin border-t-teal-600"></div>
      </div>
    </div>
  );
};

export default Spinner;