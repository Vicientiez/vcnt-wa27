import {Box, ClickAwayListener, Stack, styled, type Theme, Toolbar, useTheme} from '@mui/material'
import MuiDrawer from "@mui/material/Drawer";
import useMediaQuery from "@mui/material/useMediaQuery";
// import Search from "../header/Search.tsx";
// import NavigatorsControl from "./NavigatorsControl.tsx";
import {useContainer} from "../providers/main";
import NavigatorsControl from "./NavigatorsControl.tsx";
import {shadow} from "../../theme/main";
import Navigator from "./Navigator.tsx";
import Direction from "../../config/directions/Direction.tsx";

const width = 300
const minWidth = 55

const openedMixin = (theme: Theme) =>
({
    transition: theme.transitions.create(['width', 'margin'], { easing: theme.transitions.easing.sharp, duration: theme.transitions.duration.enteringScreen }),

    [theme.breakpoints.down('sm')]:
    {
        width: `calc(50% - ${ theme.spacing(4) })`,
    },
    [theme.breakpoints.between('sm', 'md')]:
    {
        width: `calc(${ width }px + ${ theme.spacing(4) })`,
    },
    [theme.breakpoints.up('md')]:
    {
        width: `calc(${ width }px + ${ theme.spacing(4) })`,
    },
})
const closedMixin = (theme: Theme) =>
({
    transition: theme.transitions.create(['width', 'margin'], { easing: theme.transitions.easing.sharp, duration: theme.transitions.duration.leavingScreen }),
    [theme.breakpoints.down('sm')]:
    {
        width: `calc(50% - ${ theme.spacing(4) })`,
    },
    [theme.breakpoints.between('sm', 'md')]:
    {
        width: `calc(${ width }px + ${ theme.spacing(4) })`,
    },
    [theme.breakpoints.up('md')]:
    {
        width: `calc(${ minWidth }px + ${ theme.spacing(4) })`,
    },
})

const PermanentDrawer = styled(MuiDrawer, { shouldForwardProp: prop => prop !== 'open' })(({ theme, open }) =>
({
    flexShrink: 0,
    whiteSpace  : 'nowrap',
    boxSizing   : 'border-box',
    width: `calc(${ width }px + ${ theme.spacing(4) })`,

    ...(open ? openedMixin(theme) : closedMixin(theme)),
    '& .MuiDrawer-paper':
    {
        width: `calc(${ width }px + ${ theme.spacing(4) })`,
        ...(open ? openedMixin(theme) : closedMixin(theme)),
        backgroundColor: 'transparent',
        backgroundImage: 'none',
        boxShadow: 'none',
        padding: theme.spacing(2),
        height: `calc(100% - ${ theme.spacing(4) })`,
        border: 'none',
    }
}))

const Container = styled(Stack)(({ theme }) =>
({
    flexGrow: 1,
    '& *': { userSelect: 'none' },
    position: 'relative',
    boxShadow:   shadow(theme, 5),
    borderRadius: theme.spacing(2),
    background: theme.palette.background.default,
    padding: theme.spacing(2),
}))
const Scroller = styled(Stack)(() =>
({
    overflowX: 'hidden',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    position: 'absolute',
    overflowY: 'auto',
}))


const MenuControl = () =>
{
    const { menuControlOpen, setMenuControlOpen } = useContainer()

    const theme = useTheme()
    const xs = useMediaQuery(theme.breakpoints.down('sm'))

    const lg = useMediaQuery(theme.breakpoints.up('lg'))

    const onClickAway = (event: MouseEvent | TouchEvent) =>
    {
        if ((event.target as HTMLElement).id !== 'menu-button-header') setMenuControlOpen(false)
    }

    return <PermanentDrawer open={ menuControlOpen } variant={ 'permanent' } anchor={ xs ? 'right' : 'left' } onMouseEnter={  () => setMenuControlOpen(old => lg ? true : old)  } onMouseLeave={ () => setMenuControlOpen(old => lg ? false : old) }>
        <ClickAwayListener onClickAway={ onClickAway } mouseEvent="onClick">
            <Stack sx={{ height: '100%', padding: 0 }} >
                <Toolbar />
                <Container direction='column'>
                    <Scroller>
                        <Stack sx={{ minHeight: `calc(100% - ${ theme.spacing(2) })`, padding: theme.spacing(1, 2) }}>
                            <Box sx={{ flexGrow: 1 }}>
                                {/*{ xs && <Search/> }*/}
                                <NavigatorsControl/>
                            </Box>
                            <Navigator>{ Direction.Setting }</Navigator>
                            {/*<ProfileControl/>*/}
                        </Stack>
                    </Scroller>
                </Container>
            </Stack>
        </ClickAwayListener>
    </PermanentDrawer>

}

export default MenuControl