import { useState } from "react";
import Usegif from "../Hooks/Usegif";
import Spinner from "./Spinner";

const API_KEY=process.env.REACT_APP_GIF_API_KEY;
const Tag = () => {
  const [tag,settag]=useState('');
  const {gif,loading,fetchdata}=Usegif(tag);
  return (
    <div className="w-1/2  bg-blue-400 rounded-lg border border-black flex flex-col items-center gap-y-10 mt-[15px]">
      <h1 className="text-2xl mt-4 underline font-bold uppercase"> Random {tag} Gif</h1>
      {
        loading ?(<Spinner/>):(<img
      src={gif}
      width="450"
      />)
      }
      <input
      className="w-9/11 mb-3 text-2xl font-bold py-3 rounded-lg bg-white border boccrder-black text-center"
      onChange={(event) => settag(event.target.value)} 
      value={tag}
      />
      
      <button
      className="font-semibold w-10/12 mb-4 bg-yellow-100 
      text-lg py-3 rounded-lg"
      onClick={()=>
        fetchdata(tag)}
        value={tag}
      >Generate</button>

    </div>
  )
}

export default Tag
