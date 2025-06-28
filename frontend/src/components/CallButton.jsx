import { VideoIcon } from "lucide-react";

function CallButton({ handleVideoCall }) {
  return (
    <div className="px-3 py-3.5 border-b  w-full flex justify-end sticky top-0 z-20">
      <button
        onClick={handleVideoCall}
        className="btn btn-success btn-sm text-white rounded-full"
      >
        <VideoIcon className="size-5 sm:size-6" />
      </button>
    </div>
  );
}


export default CallButton;