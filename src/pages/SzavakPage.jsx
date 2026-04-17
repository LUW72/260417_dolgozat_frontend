
import React, { useContext, useState } from 'react';
import { SzavakContext } from '../contexts/SzavakContext';

export default function SzavakPage() {

    const { temaLista, szoLista, getTemaIdAlapjan, getSzavak } = useContext(SzavakContext);

    const [selected, setSelected] = useState('');
    //const [input, setInput] = useState({});

    function handleSelectChange(e) {
        const value = e.target.value;
        //console.log(value)
        setSelected(value);

        if (value === "") {
            getSzavak();
        }
        else {
            getTemaIdAlapjan(value);
        }
    }

    function handleTextInputChange(index, e) {
        //setInput()
    }


    return (
        <div className="container">
            <div className="col-md-3 align-items-left">
                <h1>Szótár</h1>
                <h4>Szavak</h4>
            </div>
            <div className="mb-4 col-md-4" >
                <select className="form-select" value={selected} onChange={handleSelectChange}>
                    <option value="">Válassz témát</option>
                    {temaLista.map((t, i) => (
                        <option key={i} value={t.id}>{t.temanev}</option>
                    ))}

                </select>
            </div>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>ANGOL</th>
                        <th>MAGYAR</th>
                        <th>visszajelzés</th>
                    </tr>
                </thead>
                <tbody >
                    {szoLista.map((s, i) => (

                        <tr key={i} /*className="col-md-4 col-md-1"*/>
                            <td>{s.angol}</td>
                            <td><input type="text" onChange={
                                (e) => handleTextInputChange(i, e.target.value)
                            }
                            /></td>
                            <td>
                                {
                                    "✔️"
                                }
                            </td>
                        </tr>
                    ))}






                </tbody>
            </table>

        </div>
    )
}
