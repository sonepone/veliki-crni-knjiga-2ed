
import {useReducer, useCallback, useEffect} from 'react';

const initialHttpState = {
data: null,
isLoading: false,
error: null,
};

function httpReducer(state, action) {
    if (action.type === 'FETCH_START') {
        return {
            ...state, // copying the existing state
            isLoading: state.data ? false : true,
            error: null,
        };
    }
    if (action.type === 'FETCH_ERROR') {
        return {
            data: null,
            isLoading: false,
            error: action.payload,
        };
    }
    if (action.type === 'FETCH_SUCCESS') {
        return {
            data: action.payload,
            isLoading: false,
            error: null,
        };
    }
    return initialHttpState; // default value for unknown actions
}


function App() {
   console.log('Usao u App');

    const [httpState, dispatch] = useReducer(
        httpReducer,
        initialHttpState
    );
    // Using useCallback() to prevent an infinite loop in useEffect()
    const fetchPosts = useCallback(async function fetchPosts() {
        console.log('Usao u: fetchPosts');
        console.log("Prije poziva - dispatch - FETCH_START");
        dispatch({ type: 'FETCH_START' });
        console.log("Nakon poziva - dispatch - FETCH_START"); // provjera da li odmah ide u App
        try {
            console.log('Prije samog poziva - built-in fetch');
            const response = await fetch(
                'https://jsonplaceholder.typicode.com/posts'
            );
            console.log('Nakon poziva - fetch: response.ok >'||response.ok||'<');
            if (!response.ok) {
                throw new Error('Failed to fetch posts.');
            }
            const posts = await response.json();
            console.log("Prije poziva - dispatch - FETCH_SUCCESS");
            dispatch({ type: 'FETCH_SUCCESS', payload: posts });
            console.log("Nakon poziva - dispatch - FETCH_SUCCESS"); // provjera kad ce biti
        } catch (error) {
            console.log("Prije poziva - dispatch - FETCH_ERROR");
            dispatch({ type: 'FETCH_ERROR', payload: error.message });
        }
    }, []);
    useEffect(
        function () {
            fetchPosts();
        },
        [fetchPosts]
    );
    return (
        <>
            <header>
                <h1>Complex State Blog</h1>
                <button onClick={fetchPosts}>Load Posts</button>
            </header>
            {httpState.isLoading && <p>Loading...</p>}
            {httpState.error && <p>{httpState.error}</p>}
            {httpState.data && <h2 >Ima elemenata: {httpState.data.length}</h2>}
        </>
    );
}


export default App;