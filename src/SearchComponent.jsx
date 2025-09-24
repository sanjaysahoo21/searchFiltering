import React from "react";
import { useState, useEffect } from "react";
import './SearchComponent.css'

function SearchComponent() {
    const [completeData, setCompleData] = useState([
        {
            name : "sanjay"
        },
        {
            name : "sanjeev"
        },
        {
            name : "yashwant"
        },
        {
            name : "yashwanthi"
        },
        {
            name : "kiran"
        },
        {
            name : "keerthi"
        }
    ])

    const [querySelect, setQuerySelect] = useState([]);

    const [searchData, setSearchData] = useState("");

    const check = (event) => {
        setSearchData(event.target.value);
    }

    useEffect(()=>{
        var arr = completeData.filter(ele => ele.name.includes(searchData))
        setQuerySelect( arr.length < 0 ? completeData : arr)
    },[searchData])

    return(
        <>
            <input placeholder="search" onChange={check} value={searchData}/>
            <div className="container">
                {querySelect.map(ele => {
                    return (
                        <div className="card">{ele.name}</div>
                    )
                })}
            </div>
        </>
    )
}

export default SearchComponent;