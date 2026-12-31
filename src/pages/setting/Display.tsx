import {Avatar, List, ListItem, ListItemAvatar, ListItemText, Paper, Stack, Typography, useTheme} from "@mui/material";

const Display = () =>
{
    const theme = useTheme()
    return <Stack direction='column' spacing={ 1 }>
        <Typography variant='h6'>Hiển thị</Typography>
        <Paper sx={{ padding: theme.spacing(1) }}>
            <List>
                <ListItem>
                    <ListItemAvatar>
                        <Avatar></Avatar>
                    </ListItemAvatar>
                    <ListItemText primary='Chế độ'/>
                </ListItem>
            </List>
        </Paper>
    </Stack>
}

export default Display