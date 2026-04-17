import React from 'react';
import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const SzavakContext = createContext();

export default function SzavakProvider({ children }) {

    const [szoLista, setSzolista] = useState([]);
    const [temaLista, setTemaLista] = useState([]);

    function getSzavak() {
        axios.get("http://127.0.0.1:8000/api/szavak")
            .then(res => {
                setSzolista(res.data)
            })
            .catch(err => console.log(err))
    };

    function getTemak() {
        axios.get("http://127.0.0.1:8000/api/tema")
            .then(res => {
                setTemaLista(res.data)
            })
            .catch(err => console.log(err))
    };

    function getTemaIdAlapjan(lekerdezettTemaId) {
        axios.get(`http://127.0.0.1:8000/api/szavak/${lekerdezettTemaId}`)
            .then(res => {
                setSzolista(res.data)

            })
            .catch(err => console.log(err))
    };

    useEffect(() => {
        getSzavak()
    }, [])

    useEffect(() => {
        getTemak()
    }, [])    


    return (
        <SzavakContext.Provider value={{ szoLista, temaLista, getSzavak, getTemak,getTemaIdAlapjan}}>
            {children}
        </SzavakContext.Provider>
    )
}

