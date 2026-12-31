import {Avatar, List, ListItem, ListItemAvatar, ListItemText, Paper, Stack, Typography, useTheme} from "@mui/material";

const Information = () =>
{
    const theme = useTheme()
    return <Stack direction='column' spacing={ 1 }>
        <Typography variant='h6'>Thông tin hệ thống</Typography>
        <Paper sx={{ padding: theme.spacing(1) }}>
            <List>
                <ListItem>
                    <ListItemAvatar>
                        <Avatar></Avatar>
                    </ListItemAvatar>
                    <ListItemText primary='Phiên bản'/>
                </ListItem>
            </List>
        </Paper>
    </Stack>
}

export default Information