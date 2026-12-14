import {ListItemButton, ListItemIcon, ListItemText, styled, type Theme, useTheme} from "@mui/material";
import MuiListItem from "@mui/material/ListItem";
import useMediaQuery from "@mui/material/useMediaQuery";
import {useContainer, useDirection} from "../providers/main";
import Direction from "../../config/directions/Direction.tsx";
import {Link} from 'react-router-dom'

interface ContainerProps
{
    open: boolean
}

const Container = styled(MuiListItem, { shouldForwardProp: prop => prop !== 'open' })<ContainerProps>(({ theme, open }) =>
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

interface NavigatorProps
{
    children: Direction
}

const Navigator = ({ children }: NavigatorProps) =>
{
    const { menuControlOpen, setMenuControlOpen } = useContainer()
    const { includes, special, getLast } = useDirection()
    const theme = useTheme()

    const { Icon, name, url } = children.path
    const lg = useMediaQuery(theme.breakpoints.up('lg'))

    const getURL = () =>
    {
        const output = children.children ? children.children[0]?.path?.url : url
        const last = getLast()
        return last instanceof Direction && output === last.path.url && special ? undefined : output
    }

    const onClick = () => setMenuControlOpen(old => lg ? old : false)

    return <Container open={ menuControlOpen } >
        {/* @ts-expect-error MUI 9 polymorphic component typing */}
        <ListItemButton selected={ includes(children) }
                        onClick={ onClick }
                        component={ Link } to={ getURL() }>
            <ListItemIcon>
                <Icon/>
            </ListItemIcon>
            <ListItemText primary={ name }/>
        </ListItemButton>
    </Container>
}

export default Navigator