export const createPeer = (socketId, socket, stream) => {
  const peer = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });

  stream.getTracks().forEach(track => peer.addTrack(track, stream));

  peer.onicecandidate = e => {
    if (e.candidate) {
      socket.emit("ice-candidate", { candidate: e.candidate, to: socketId });
    }
  };

  peer.createOffer().then(offer => {
    peer.setLocalDescription(offer);
    socket.emit("call-user", { to: socketId, signal: offer });
  });

  peer.ontrack = e => {
    const audio = document.createElement("audio");
    audio.srcObject = e.streams[0];
    audio.autoplay = true;
    audio.play();
    document.body.appendChild(audio);
  };

  return peer;
};

export const addPeer = (incomingSignal, from, socket, stream) => {
  const peer = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });

  stream.getTracks().forEach(track => peer.addTrack(track, stream));

  peer.onicecandidate = e => {
    if (e.candidate) {
      socket.emit("ice-candidate", { candidate: e.candidate, to: from });
    }
  };

  peer.ontrack = e => {
    const audio = document.createElement("audio");
    audio.srcObject = e.streams[0];
    audio.autoplay = true;
    audio.play();
    document.body.appendChild(audio);
  };

  peer.setRemoteDescription(new RTCSessionDescription(incomingSignal)).then(() => {
    peer.createAnswer().then(answer => {
      peer.setLocalDescription(answer);
      socket.emit("answer-call", { to: from, signal: answer });
    });
  });

  return peer;
};
