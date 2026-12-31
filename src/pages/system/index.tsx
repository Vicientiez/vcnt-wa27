import {Fragment} from "react";
import { QRCode } from "react-qr-code";
import {useTheme} from "@mui/material";

const System = () =>
{
    const theme = useTheme()
    const link = `${ __SERVER__ }/application/test1`


    return <Fragment>
        <QRCode value={ link } bgColor='transparent' fgColor={ theme.palette.action.active } size={ 300 } level={ "H" }/>

    </Fragment>
}

export default System