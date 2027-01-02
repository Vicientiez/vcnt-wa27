import {type Components, type Theme} from "@mui/material";
import { shadow } from "../main";
import { paginationItemClasses } from '@mui/material/PaginationItem'

const MuiPagination: Components<Theme>['MuiPagination'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            [`& .${ paginationItemClasses.page }`]:
            {
                boxShadow: shadow(theme, 0),

                ['&:hover']:
                {
                    boxShadow: shadow(theme, 1, true),
                },
                ['&:active']:
                {
                    boxShadow: shadow(theme, 3, true),
                }
            },
            [`& .${ paginationItemClasses.previousNext }`]:
            {
                boxShadow: shadow(theme, 5),

                ['&:hover']:
                {
                    boxShadow: shadow(theme, 3),
                },
                ['&:active']:
                {
                    boxShadow: shadow(theme, 1),
                },
            },
            ['& .Mui-selected']:
            {
                boxShadow: shadow(theme, 5, true),

                ['&:hover']:
                {
                    boxShadow: shadow(theme, 3, true),
                },
                ['&:active']:
                {
                    boxShadow: shadow(theme, 1, true),
                }
            }
        }),
    }
}

export default MuiPagination