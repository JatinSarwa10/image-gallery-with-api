const Button = ({ index, setIndex, setUserData }) => {
  return (
    <div className="flex justify-center gap-6 items-center p-4">
      <button 
        className="bg-amber-400 text-black px-6 py-2 font-semibold rounded-lg hover:bg-amber-500 active:scale-95 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => {
          if (index > 1) {
            setIndex(index - 1);
            setUserData([]);
          }
        }}
        disabled={index === 1}
      >
        Prev
      </button>
      
      <span className="text-white">Page {index}</span>
      
      <button 
        className="bg-amber-400 text-black px-6 py-2 font-semibold rounded-lg hover:bg-amber-500 active:scale-95 transition-transform"
        onClick={() => {
          setIndex(index + 1);
          setUserData([]);
        }}
      >
        Next
      </button>
    </div>
  );
}

export default Button