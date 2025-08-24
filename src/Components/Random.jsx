import Usegif from "../Hooks/Usegif";
import Spinner from "./Spinner";

const Random = () => {
 
  const {gif,loading,fetchdata}=Usegif();
  function clickhandler(){
    fetchdata();
  }
  return (
    <div className="w-1/2  bg-green-400 rounded-lg border border-black flex flex-col items-center gap-y-10 mt-[15px]">
      <h1 className="text-2xl mt-4 underline font-bold uppercase">A Random Gif</h1>
      {
        loading ?(<Spinner/>):(<img
      src={gif}
      width="450"
      />)
      }
      
      <button
      className="font-semibold w-10/12 mb-4 bg-yellow-100 
      text-lg py-3 rounded-lg"
      onClick={clickhandler}
      >Generate</button>

    </div>
  )
}

export default Random
