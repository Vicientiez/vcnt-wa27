import {type Components, type Theme} from "@mui/material";
import {chipClasses} from '@mui/material/Chip';

import {shadow} from "../main";

const MuiChip: Components<Theme>['MuiChip'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            boxShadow: shadow(theme, 3),
            background: 'transparent',

            [`& .${ chipClasses.icon }`]:
            {
                padding: theme.spacing(0, 0, 0, 1),
            },
            [`&.${ chipClasses.disabled }`]:
            {
                boxShadow: shadow(theme, 5,true),
            },
            [`&:hover`]:
            {
                boxShadow: shadow(theme, 1),
            },
            [`&:active`]:
            {
                boxShadow: shadow(theme, 3, true),
            },
        }),
    }
}

export default MuiChip