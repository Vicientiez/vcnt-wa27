import {ThemeProvider} from '@mui/material/styles'
import style from './index.ts'
import useMediaQuery from "@mui/material/useMediaQuery"
import GlobalTheme from "./GlobalTheme.tsx";


const ThemeMode = ({ mode, children }) =>
{
    const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)')
    const getThemeMode = () => mode ? mode === 'system' ? (prefersDarkMode ? 'dark' : 'light') : mode : (prefersDarkMode ? 'dark' : 'light')

    return <ThemeProvider theme={ style(getThemeMode()) }>
        <GlobalTheme/>
        { children }
    </ThemeProvider>
}

export default ThemeMode