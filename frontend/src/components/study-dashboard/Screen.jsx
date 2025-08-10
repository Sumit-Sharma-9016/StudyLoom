import { useContext} from "react";
import { AppContext } from "../../context/AppProvider";

const Screen = () => {
  const { currentVideoId } = useContext(AppContext);

  return (
    <div className="w-full h-[88%] bg-[#181818] overflow-hidden">
      {currentVideoId ? (
        <iframe
          className="w-full h-full rounded-sm"
          src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=1`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <div className="flex items-center justify-center h-full text-white text-xl">
          No video playing
        </div>
      )}
    </div>
  );
};

export default Screen;
