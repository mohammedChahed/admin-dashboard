import SearchFilterBar from "../../components/ui/inputSearch";
import { MdRemoveRedEye } from "react-icons/md";
import { TbXboxXFilled } from "react-icons/tb";
import { FaCheckCircle } from "react-icons/fa";
import { GiInterdiction } from "react-icons/gi";
import {AgenciesData} from "../../data/agencies"
import {useState } from "react";
import clsx from "clsx";
import AddAgencyForm from "../../components/ui/addAgencyModel";
export default function Agence() {
    const [agency , setAgency] = useState(AgenciesData) ; 
    const [agencyStatus , setAgencyStatus] = useState("");
    const [search , setSearch] = useState("");
    const [openAdd , setOpenAdd] = useState(false) ;
    const [isActive , setIsActive] = useState(false)

    function handlIsActive() {
        setIsActive(!isActive)
    }
    
    function handlActions(id){
        setAgency(prev => 
            prev.map(agency =>
                agency.id === id ? {...agency , status:agency.status === "active" ? "disabled":"active"} : agency
            )
            
        )
    }
    function handlSearch(e){
        setSearch(e.currentTarget.value)
    }
    function handlStatus(status) {
        setAgencyStatus(status)
    }

    const filtredAgencies = agency.filter(item => {
        if(!search && agencyStatus === "") {
            return true ;
        }
        const matchSearch = 
            item.name.toLowerCase().includes(search.toLowerCase());
        const matchStatus =
            agencyStatus === "" || item.status === agencyStatus
        return matchSearch && matchStatus
    })

    const listData = filtredAgencies.map((item,i) => {
        const status = clsx(
            `px-3 py-1 rounded-full text-xs font-semibold `,
            {
                "bg-[#15363e] text-[#26c361]" : item.status === "active",
                "bg-[#2c2839] text-[#d94d4e]" : item.status === "disabled"
            })
        const actions = clsx(`  px-6 py-2 rounded-full text-xs flex gap-2 items-center
                                border transition cursor-pointer`,
            {
                "border-[#2ac163] text-[#2ac163] hover:bg-[#15363e]" : item.status === "disabled",
                "border-[#ec4545] text-[#ec4545] hover:bg-[#2c2839]" : item.status === "active"
            })
        return(
            <tr class="border-b border-white/5 hover:bg-white/5 transition">
                            <td class="px-6 py-4 flex items-center gap-3">
                                <span class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">
                                RX
                                </span>
                                <div>
                                <p class="font-semibold text-white">{item.name}</p>
                                <p class="text-xs text-gray-400">{item.id}</p>
                                </div>
                            </td>
                             <td class="px-6 py-4">{item.city}</td>
                            <td class="px-6 py-4 text-center">
                                <span class="px-3 py-1 rounded-full bg-white/10 text-white">
                                    {item.cars}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-center">
                                <span class={status}>
                                    ● {item.status}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-center flex justify-center gap-3">
                                <button class="text-gray-400 hover:text-white transition">
                                    <MdRemoveRedEye className="text-xl"/>
                                </button>
                                <button class={actions} onClick={() => handlActions(item.id)}>
                                {item.status === "active" ? 
                                    (
                                        <span className="flex gap-2 items-center"> 
                                            <GiInterdiction /> Disable 
                                        </span>
                                    ) 
                                    : ( 
                                        <span className="flex gap-2 items-center">
                                            <FaCheckCircle /> Enable
                                        </span>
                                    )}
                                
                                </button>
                            </td>
                            </tr>
        );
    })

    function openAddAgency() {
        setOpenAdd(true) ; 
    }
    function cancelAdd(){
        setOpenAdd(false)
    }
    function addAgency(formData) {
        const newName = formData.get("name");
        const newCity = formData.get("city");
        const newCar = formData.get("cars");

        setAgency(prev => [
            ...prev,
            {
                id: `AG-${String(agency.length + 1).padStart(4, "0")}`,
                name: newName,
                city: newCity,
                cars: newCar,
                status: isActive ? "active" : "disabled"
        }])
        setOpenAdd(false)
        
    }
    return(
        <main>
            <div>
                <div className="flex justify-between mb-10 ">
                    <h1 className="text-2xl font-bold">Agencies Management</h1>
                    <button onClick={openAddAgency}
                            className=" px-4 py-2 bg-[#3173b4] text-white text-sm 
                                        font-medium rounded-lg hover:bg-blue-700 
                                        transition-colors cursor-pointer">
                        +Add New Agency</button>
                </div>
                <SearchFilterBar placeholder="Search agency by name" activeClick={() => handlStatus("active")} allClick={() => handlStatus("")} 
                                blockClick={() => handlStatus("disabled")} onchange={handlSearch} />
                <div className="flex gap-3 ml-2 mb-7">
                    <span className="flex gap-2 items-center">
                        <MdRemoveRedEye />
                        <span>VIEW DETAILS</span>
                    </span>
                    <span className="flex gap-2 items-center">
                        <FaCheckCircle className="text-[#5cc789]"/>
                        <span>ENABLE AGENCY</span>
                    </span>
                    <span className="flex gap-2 items-center">
                        <TbXboxXFilled className="text-[#e6777b]"/>
                        <span>DISABLE AGENCY</span>
                    </span>
                </div>  
                    <div class="bg-[#0f2137] rounded-xl overflow-hidden border border-white/5">
                        <table class="w-full text-sm text-gray-300">
                            <thead class="text-xs uppercase text-gray-400 bg-[#0c1b2e]">
                                <tr>
                                <th class="px-6 py-4 text-left">Agency</th>
                                <th class="px-6 py-4 text-left">City</th>
                                <th class="px-6 py-4 text-center">Cars</th>
                                <th class="px-6 py-4 text-center">Status</th>
                                <th class="px-6 py-4 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listData}
                            </tbody>
                        </table>
                    </div>
            </div>
            {openAdd && 
                <AddAgencyForm cancel={cancelAdd} onClickIsActive={handlIsActive}
                               isActive={isActive} action={addAgency} />
            }
        </main>
    );
}