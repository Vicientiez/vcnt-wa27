import {Avatar, List, ListItem, ListItemAvatar, ListItemText, Paper, Stack, Typography, useTheme} from "@mui/material";

const SFX = () =>
{
    const theme = useTheme()
    return <Stack direction='column' spacing={ 1 }>
        <Typography variant='h6'>SFX</Typography>
        <Paper sx={{ padding: theme.spacing(1) }}>
            <List>
                <ListItem>
                    <ListItemAvatar>
                        <Avatar></Avatar>
                    </ListItemAvatar>
                    <ListItemText primary='Âm thông báo'/>
                </ListItem>
            </List>
        </Paper>
    </Stack>
}

export default SFX