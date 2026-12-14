import {type Components, type Theme} from "@mui/material";
import {shadow} from "../main";

const MuiIconButton: Components<Theme>['MuiIconButton'] =
{
    defaultProps:
    {
        disableRipple: true
    },
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            borderRadius: theme.spacing(999),
            boxShadow:   shadow(theme, 5),

            '&:hover':
            {
                boxShadow:   shadow(theme, 3),
            },
            '&:active':
            {
                boxShadow:   shadow(theme, 1),
            },
        }),
    }
}

export default MuiIconButton