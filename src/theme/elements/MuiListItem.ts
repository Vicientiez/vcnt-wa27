import {type Components, type Theme} from "@mui/material";

const MuiListItem: Components<Theme>['MuiListItem'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            padding: theme.spacing(0.5, 0),
        }),
    }
}

export default MuiListItem