import React, { useState } from "react";
import img from "../../assets/images/profile.png"
import { clientsData } from "../../data/users";
import clsx from "clsx";
import SearchFilterBar from "../../components/ui/inputSearch";
export default function Client(){
    const [client , setClient] = useState(clientsData)
    const [search, setSearch] = React.useState("");
    const [Clientstatus, setClientStatus] = React.useState(null);
    function handleBtnStatus(id){
        setClient(prev => 
                prev.map( client => 
                    client.id == id ? {...client , status: !client.status} : client
            )
        )
    }
    function handSearch(e) {
        setSearch(e.currentTarget.value)
    }
    function handlSubmit(status) {
        setClientStatus(status)
    }
    const filtrClients = client.filter(item => {
        if (!search && Clientstatus === null) {
            return true;
        }
        const matchSearch =  
            item.email.toLowerCase().includes(search.toLowerCase());
        const matchStatus =
            Clientstatus === null || item.status === Clientstatus
        return matchSearch && matchStatus
    })
    
    const listData = filtrClients.map(elem => {
        const classNameStatus = clsx(
            "px-3 py-2 rounded-xl text-sm font-medium",
            {
            "bg-[#1c3c49] text-green-500" : elem.status  ,
            "bg-[#4b313e] text-[#d0837c]" : !elem.status 
        })
        const classNameBtn = clsx(
           `font-medium text-base
            px-4 py-2
            text-white tracking-wider
            rounded-full
            bg-gradient-to-t
            active:scale-95
            transition-all
            cursor-pointer select-none `,
            {
            "from-[#dc2626] to-[#f87171]" : elem.status ,
            "from-[#14a73e] to-[#66f771]" : !elem.status
        })
        return(
            <tr className=" text-center border-b border-[#343f52]">
                        <td className="flex  items-center gap-3">
                            <img className="w-10 h-10 rounded-full" src={elem.avatar} alt="" />
                            <h2>{elem.name}</h2>
                        </td>
                        <td>{elem.email}</td>
                        <td>{elem.phone}</td>
                        <td>{elem.city}</td>
                        <td >
                            <span className={classNameStatus}>
                            {elem.status ? "Active" : "Blocked" }
                            </span>
                        </td>
                        <td>
                            <button onClick={() => handleBtnStatus(elem.id)} className={classNameBtn}>{ elem.status ? "blocked" : "unblocked"}</button> 
                        </td>
            </tr>
        );
    })

    return(
        <main>
            <SearchFilterBar placeholder="Search clients by email" onchange={handSearch} activeClick={()=>handlSubmit(true)} 
                             blockClick={()=>handlSubmit(false)} allClick={()=>handlSubmit(null)}  />
            <div className="over-flow-hidden rounded-xl border border-[#343f52] ">

                <table className="w-full">
                    <thead className="border-b  border-[#343f52] bg-[#122335]">
                        <tr>
                            <th>Users</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>City</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listData}
                    </tbody>
                </table>
            </div>
        </main>
    );
}