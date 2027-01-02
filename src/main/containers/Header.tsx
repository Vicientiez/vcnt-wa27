import {AppBar, Toolbar, useTheme} from "@mui/material";
// import Search from "./Search";
import MenuButton from "./MenuButton";
import Title from "./Title.tsx";
import AddButton from "../../theme/components/Button/AddButton.tsx";
import CloseButton from "../../theme/components/Button/CloseButton.tsx";

const Header = () =>
{
    const theme = useTheme()

    return <AppBar sx={{  zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar sx={{ flexDirection: 'row' }}>
            <MenuButton/>
            <Title/>
            <AddButton/>
            <CloseButton/>
            {/*{ !xs && <Search/>}*/}
        </Toolbar>
    </AppBar>
}

export default Header