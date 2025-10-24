import ZegoServerAssistant from "zego-server-assistant";

const APP_ID = parseInt(process.env.ZEGOCLOUD_APP_ID);
const SERVER_SECRET = process.env.ZEGOCLOUD_SERVER_SECRET;

// Verify env variables are loaded
console.log('ZEGO Config:', { 
  appId: APP_ID,
  serverSecret: SERVER_SECRET ? 'SET' : 'MISSING'
});

export const generateToken = (req, res) => {
  const { roomID, userID, userName } = req.body;
  const token = ZegoServerAssistant.generateToken(
    APP_ID,
    SERVER_SECRET,
    roomID,
    userID,
    userName
  );
  res.json({ token });
};