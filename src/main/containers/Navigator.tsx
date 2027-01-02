import {ListItemButton, ListItemIcon, ListItemText, useTheme} from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import {useContainer, useDirection} from "../providers/main";
import Direction from "../../config/directions/Direction.tsx";
import {Link} from 'react-router-dom'
import Container from '../../theme/components/ListItem/Navigator.ts'

interface NavigatorProps
{
    children: Direction
}

const Navigator = ({ children }: NavigatorProps) =>
{
    const { menuControlOpen, setMenuControlOpen } = useContainer()
    const { includes } = useDirection()
    const theme = useTheme()

    const { Icon, name } = children.path
    const lg = useMediaQuery(theme.breakpoints.up('lg'))

    const onClick = () => setMenuControlOpen(old => lg ? old : false)

    return <Container open={ menuControlOpen } >
        <ListItemButton selected={ includes(children) } onClick={ onClick } component={ Link } to={ children.path.url }>
            <ListItemIcon>
                <Icon/>
            </ListItemIcon>
            <ListItemText primary={ name }/>
        </ListItemButton>
    </Container>
}

export default Navigator