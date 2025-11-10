// video.js
window.onload = function () {
  const domain = "meet.jit.si";
  const options = {
    roomName: "VirtualClassroomRoom",
    width: "100%",
    height: 600,
    parentNode: document.getElementById("jitsi-container"),
  };
  new JitsiMeetExternalAPI(domain, options);
};
