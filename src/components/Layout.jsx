import {NavLink, Outlet} from "react-router";
export default function Layout() {
    return(
        <div className ="app">
            <header className="header">
                <h1 className="brand">Share A Plate Rwanda</h1>
                <nav className="menu">
                    <NavLink to ="/" end>Home</NavLink>
                    <NavLink to = "/recipients" >Recipients</NavLink>
                    <NavLink to = "/donors">Donors</NavLink>
                    <NavLink to = "/food-types">Food Types</NavLink>
                    <NavLink to ="/collection-points"> Collection Points</NavLink>
                    <NavLink to = "/donations">Donations</NavLink>
                </nav>
            </header>
            <main className="content">
                <Outlet />
            </main>
        </div>
    );
    
}