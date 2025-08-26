import { createContext, useEffect, useReducer } from "react";
import PropTypes from 'prop-types';

// Estado inicial, tenta carregar o usuário do localStorage.
const INITIAL_STATE = {
    user: JSON.parse(localStorage.getItem("user")) || null,
    isFetching: false,
    error: false,
};

export const AuthContext = createContext(INITIAL_STATE);

// Reducer para gerenciar as ações de autenticação.
const AuthReducer = (state, action) => {
    switch (action.type) {
        case "LOGIN_START":
            return { user: null, isFetching: true, error: false };
        case "LOGIN_SUCCESS":
            return { user: action.payload, isFetching: false, error: false };
        case "LOGIN_FAILURE":
            return { user: null, isFetching: false, error: true };
        case "LOGOUT":
            localStorage.removeItem("user");
            return { user: null, isFetching: false, error: false };
        default:
            return state;
    }
};

// Provedor de contexto que envolve a aplicação.
export const AuthContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(AuthReducer, INITIAL_STATE);

    // Efeito para sincronizar o estado com o localStorage sempre que o usuário mudar.
    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(state.user));
    }, [state.user]);

    return (
        <AuthContext.Provider
            value={{
                user: state.user,
                isFetching: state.isFetching,
                error: state.error,
                dispatch,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

AuthContextProvider.propTypes = {
    children: PropTypes.node.isRequired,
};
