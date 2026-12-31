import {type Components, type Theme} from "@mui/material";
import { linearProgressClasses } from '@mui/material/LinearProgress';

const MuiLinearProgress: Components<Theme>['MuiLinearProgress'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            height: 10,
            borderRadius: 5,
            [`& .${ linearProgressClasses.bar }`]:
            {
                backgroundColor: '#1a90ff',
                ...theme.applyStyles('dark', {
                    backgroundColor: theme.palette.grey[800],
                }),
            },
        }),
    }
}

export default MuiLinearProgress