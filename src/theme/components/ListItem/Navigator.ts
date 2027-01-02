import {styled, type Theme} from "@mui/material";
import MuiListItem from "@mui/material/ListItem";

interface NavigatorProps
{
    open: boolean
}

const Navigator = styled(MuiListItem, { shouldForwardProp: prop => prop !== 'open' })<NavigatorProps>(({ theme, open }) =>
({
    overflow: 'hidden',
    ...(open ? openedMixin(theme) : closedMixin(theme)),
}))

const openedMixin = (theme: Theme) =>
({
    transition: theme.transitions.create(['width'], { easing: theme.transitions.easing.sharp, duration: theme.transitions.duration.enteringScreen }),
    [theme.breakpoints.up('md')]:
    {
        width: 300,
    },
})
const closedMixin = (theme: Theme) =>
({
    transition: theme.transitions.create(['width'], { easing: theme.transitions.easing.sharp, duration: theme.transitions.duration.leavingScreen }),

    [theme.breakpoints.up('md')]:
    {
        width: 55,
    },
})

export default Navigator