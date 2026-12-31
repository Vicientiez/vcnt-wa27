import {Fragment} from "react";
import { QRCode } from "react-qr-code";
import {useTheme} from "@mui/material";

const System = () =>
{
    const theme = useTheme()
    const link = `${ __ADMIN__ }/upload/box-1`


    return <Fragment>
        <QRCode value={ link } bgColor='transparent' fgColor={ theme.palette.action.active } size={ 300 } level={ "H" }/>

    </Fragment>
}

export default System