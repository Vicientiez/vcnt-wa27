import {type Components, type Theme} from "@mui/material";
import {cardActionAreaClasses} from '@mui/material/CardActionArea';

import {shadow} from "../main";

const MuiCard: Components<Theme>['MuiCard'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            [`& .${ cardActionAreaClasses.root }`]:
            {
                [`&:hover  .${ cardActionAreaClasses.focusHighlight }`]:
                {
                    opacity: 0
                },
                [`&:hover`]:
                {
                    background: 'transparent'
                },
            },
            [`&:hover`]:
            {
                boxShadow:   shadow(theme, 1),
            },
            [`&:active`]:
            {
                boxShadow:   shadow(theme, 3, true),
            },
        }),
    }
}

export default MuiCard