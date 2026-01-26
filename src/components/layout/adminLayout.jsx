import AppBar from "./appBar";
import SideBar from "./sidebar";
import { Outlet } from "react-router-dom";

export default function Layout(){

    return(
        <>
            <SideBar />
            <AppBar />
            <main className="main fixed top-30 right-8  bg-[#15263a] h-[calc(100vh-7rem)]
                             w-265 rounded-2xl text-[#d3d8e3] border border-[#343f52] overflow-y-auto
                             p-10">
                <Outlet />
            </main>
        </>
    );
}