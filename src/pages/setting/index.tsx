import {Grid} from "@mui/material";
import Display from "./Display.tsx";
import SFX from "./SFX.tsx";
import Information from "./Information.tsx";

const Setting = () =>
{
    return <Grid container columns={ 12 } sx={{ width: '100%' }} spacing={ 2 }>
        <Grid size={ 4 }>
            <Display/>
        </Grid>
        <Grid size={ 4 }>
            <SFX/>
        </Grid>
        <Grid size={ 4 }>
            <Information/>
        </Grid>
    </Grid>
}

export default Setting