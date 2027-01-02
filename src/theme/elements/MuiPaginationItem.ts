import {type Components, type Theme} from "@mui/material";

const MuiPaginationItem: Components<Theme>['MuiPaginationItem'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            transition: theme.transitions.create(['box-shadow'], { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),
            background: 'transparent !important',
            fontWeight: theme.typography.fontWeightBold,
        }),
    }
}

export default MuiPaginationItem