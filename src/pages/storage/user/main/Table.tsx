import {TableContainer as MuiTableContainer, Table as MuiTable, useTheme, Box} from "@mui/material";
import Header from "./Header.tsx";

const Table = () =>
{
    const theme = useTheme()
    // return <MuiTableContainer sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, padding: 0 }}>

    return <Box sx={{ flexGrow: 1,  display: 'flex', position: 'relative' }}>
        <MuiTableContainer sx={{ position: 'absolute', top: theme.spacing(-2), left: theme.spacing(-2), bottom: theme.spacing(-2), padding: theme.spacing(2) }}>
            <MuiTable>
                <Header/>
            </MuiTable>
        </MuiTableContainer>
    </Box>

}

export default Table