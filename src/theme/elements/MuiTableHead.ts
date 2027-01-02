import {type Components, type Theme} from "@mui/material";
import {shadow} from "../main";
import { tableCellClasses } from '@mui/material/TableCell'
import { tableRowClasses } from '@mui/material/TableRow'

const MuiTableHead: Components<Theme>['MuiTableHead'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({

            [`& .${ tableRowClasses.root }`]:
                {
                    overflow: "hidden",
                    boxShadow:   shadow(theme, 5),
                    borderRadius: theme.spacing(2),
                    minWidth: 0,

                },
            [`& .${ tableCellClasses.root }`]:
            {
                border: 'none',
                padding: theme.spacing(1, 2),

            }
        }),
    }
}

export default MuiTableHead