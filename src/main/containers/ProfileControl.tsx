import {Avatar, IconButton, List, ListItemAvatar, ListItemText, Tooltip, useTheme} from "@mui/material";
import {Public} from "@mui/icons-material";
import Navigator from '../../theme/components/ListItem/Navigator.ts'

interface ProfileControlProps
{
    open: boolean
}
const ProfileControl = ({ open } : ProfileControlProps) =>
{
    const theme = useTheme()
    return <List>
        <Navigator open={ open } sx={{ minWidth: 300 }} secondaryAction={ <Tooltip title='Trang chính' arrow disableInteractive><IconButton color='info'><Public/></IconButton></Tooltip> }>
            <ListItemAvatar sx={{ margin: theme.spacing(0, 1, 0, 1) }}>
                <Avatar/>
            </ListItemAvatar>
            <ListItemText primary='Tên người dùng' secondary='<ID người dùng>'/>
        </Navigator>
    </List>
}

export default ProfileControl