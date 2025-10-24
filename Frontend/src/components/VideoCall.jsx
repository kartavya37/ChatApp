import React, { useEffect, useRef } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const APP_ID = parseInt(import.meta.env.VITE_ZEGOCLOUD_APP_ID);
const SERVER_SECRET = import.meta.env.VITE_ZEGOCLOUD_SERVER_SECRET;

console.log('ZEGOCLOUD Config loaded:', { 
  appId: APP_ID,
  hasSecret: !!SERVER_SECRET
});

export default function VideoCall({ roomID, userName, onClose, userID }) {
  const elementRef = useRef(null);

  useEffect(() => {
    async function setupMeeting() {
      if (!elementRef.current) return;
      
      try {
        // Log connection details for debugging
        console.log('Joining video call with:', {
          roomID,
          userID,
          userName
        });

        // Create instance
        const kitToken = await ZegoUIKitPrebuilt.generateKitTokenForTest(
          APP_ID,
          SERVER_SECRET,
          roomID,
          userID,
          userName
        );

        const zp = ZegoUIKitPrebuilt.create(kitToken);

        // Join room with specific configuration
        zp.joinRoom({
          container: elementRef.current,
          scenario: {
            mode: ZegoUIKitPrebuilt.GroupCall, // Changed to GroupCall mode
            config: {
              role: ZegoUIKitPrebuilt.Host,
            },
          },
          showPreJoinView: false,
          showScreenSharingButton: true,
          showUserList: true,
          showLayoutButton: true,
          maxUsers: 2,
          layout: "Auto",
          turnOnMicrophoneWhenJoining: true,
          turnOnCameraWhenJoining: true,
          showMyCameraToggleButton: true,
          showMyMicrophoneToggleButton: true,
          showAudioVideoSettingsButton: true,
          roomTimerDisplayMode: 1, // Show call duration
          branding: { showZegoLogo: false },
          onLeaveRoom: () => {
            if (onClose) onClose();
          },
          showLeavingView: true,
        });
      } catch (error) {
        console.error("Failed to join video call:", error);
        if (onClose) onClose();
      }
    }

    setupMeeting();
  }, [roomID, userName, onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-4 rounded-lg w-[95%] h-[90%] relative">
        <div ref={elementRef} className="w-full h-full" />
      </div>
    </div>
  );
}