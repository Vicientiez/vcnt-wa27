import { Fragment } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header.tsx";
import Body from "./Body.tsx";

// import Body from "../body/index.jsx";

const BaseContainer = () =>
{
    return <Fragment>
        <Header/>
        <Body>
            <Outlet/>
        </Body>
    </Fragment>
}

export default BaseContainer