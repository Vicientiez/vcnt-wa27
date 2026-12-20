import {type Components, type Theme} from "@mui/material";

const MuiTypography: Components<Theme>['MuiTypography'] =
{
    styleOverrides:
    {
        root: ({ theme }) =>
        ({
            color: theme.palette.text.primary,
            textDecoration: 'none',
            fontFamily: 'Montserrat',
        }),

        h1: ({ theme }) =>
        ({
            color: theme.palette.primary.main,
            fontWeight: 800,
        }),
        h2: ({ theme }) =>
        ({
            color: theme.palette.primary.main,
            fontWeight: 800,
        }),
        h3: ({ theme }) =>
        ({
            color: theme.palette.primary.main,
            fontWeight: 800,
        }),
        h4: ({ theme }) =>
        ({
            color: theme.palette.primary.main,
            fontWeight: 700
        }),
        h5: ({ theme }) =>
        ({
            color: theme.palette.primary.main,
            fontWeight: 700
        }),
        h6: ({ theme }) =>
        ({
            color: theme.palette.primary.main,
            fontWeight: 700
        }),
    }
}

export default MuiTypography