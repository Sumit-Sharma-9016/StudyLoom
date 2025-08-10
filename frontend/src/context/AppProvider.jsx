import { createContext, useEffect, useState } from "react";
import { socket } from "../socket.js";
import api from "../../api";

export const AppContext = createContext();

const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [userLoading, setUserLoading] = useState(true);
    const [selectedGroup, setSelectedGroup] = useState(null);
    const [currentSession, setCurrentSession] = useState(null); 

    const [localStream, setLocalStream] = useState(null);
    const [peers, setPeers] = useState({});
    const [currentVideoId, setCurrentVideoId] = useState(null);

    useEffect(() => {
        socket.on("video-played", ({ videoId }) => {
            setCurrentVideoId(videoId);
        });

        return () => {
            socket.off("video-played");
        };
    }, []);

    useEffect(() => {
        const getUser = async () => {
        try {
            const result = await api.get('/user/me');
            setUser(result.data.user);
        } catch (error) {
            console.log(error.message);
        } finally {
            setUserLoading(false);
        }
        };
        getUser();
    }, []);

    useEffect(() => {
        const storedGroup = localStorage.getItem("selectedGroup");
        if (storedGroup) {
        setSelectedGroup(JSON.parse(storedGroup));
        }
    }, []);

    useEffect(() => {
        if (selectedGroup) {
        localStorage.setItem("selectedGroup", JSON.stringify(selectedGroup));
        } else {
        localStorage.removeItem("selectedGroup");
        }
    }, [selectedGroup]);


    return (
        <AppContext.Provider
        value={{
            user,
            userLoading,
            selectedGroup,
            setSelectedGroup,
            currentSession,
            setCurrentSession,
            localStream,
            setLocalStream,
            peers,
            setPeers,
            currentVideoId,
            setCurrentVideoId
        }}
        >
        {children}
        </AppContext.Provider>
    );
};

export default AppProvider;
