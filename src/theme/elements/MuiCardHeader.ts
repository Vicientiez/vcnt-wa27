import {type Components, type Theme} from "@mui/material";
import {cardHeaderClasses} from '@mui/material/CardHeader';
import {avatarClasses} from '@mui/material/Avatar';

const MuiCardHeader: Components<Theme>['MuiCardHeader'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            [`& .${ cardHeaderClasses.title }`]:
            {
                fontWeight: 700,
                color: theme.palette.primary.main,
            },
            [`& .${ cardHeaderClasses.subheader }`]:
            {
                color: theme.palette.primary.main,
            },
            [`& .${ cardHeaderClasses.avatar }`]:
            {
                [`& .${ avatarClasses.root }`]:
                {
                    color: theme.palette.primary.main,
                }
            }
        }),
    }
}

export default MuiCardHeader