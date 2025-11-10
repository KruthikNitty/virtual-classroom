import React, { useEffect } from "react";

const VideoRoom = () => {
  useEffect(() => {
    if (window.JitsiMeetExternalAPI) {
      const domain = "meet.jit.si";
      const options = {
        roomName: "VirtualClassroomRoom",
        width: "100%",
        height: 600,
        parentNode: document.getElementById("jitsi-container"),
      };
      new window.JitsiMeetExternalAPI(domain, options);
    } else {
      console.error("Jitsi Meet API not loaded");
    }
  }, []);

  return <div id="jitsi-container" />;
};

export default VideoRoom;
