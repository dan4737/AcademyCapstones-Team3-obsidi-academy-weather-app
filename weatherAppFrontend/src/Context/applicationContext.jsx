import React from "react";
import { useCookies } from "react-cookie";

const AppContext = React.createContext();

const AppContextProvider = ({ children }) => {
    const [cookies, setCookie, removeCookie] = useCookies(["userData"]);

    //set the userData(username and token) to cookies
    const setSession = (userData) => {
        setCookie("userData", userData, {
            path: "/",
            maxAge: 900, //15minutes
        });
    };

    //get the userData (username and token) from cookies
    const getSession = () => {
        const userData = cookies.userData || null;
        return userData;
    };

    //remove the user data (username and token) from the cookies
    const logout = () => {
        removeCookie("userData", { path: "/" });
    };

    return (
        <AppContext.Provider
            value={{
                setSession,
                getSession,
                logout,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};

// The lesson keeps the context and its provider in this one file; this rule only affects hot reload during development.
// oxlint-disable-next-line react/only-export-components
export { AppContext };
export default AppContextProvider;
