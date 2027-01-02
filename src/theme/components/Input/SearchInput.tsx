import {type ChangeEvent, useEffect, useState} from "react";
import {CircularProgress, IconButton, InputBase, Stack, styled} from "@mui/material";
import { inputBaseClasses } from '@mui/material/InputBase'
import {Close, Search} from "@mui/icons-material";
import {shadow} from "../../main";

const Input = styled(InputBase)(({ theme }) =>
({
    boxShadow: shadow(theme, 1, true),
    // background: emphasize(theme.palette.background.paper, 0.03),
    borderRadius: theme.spacing(10),
    // color: theme.palette.primary.main,
    flexGrow: 1,
    // boxShadow: `${ theme.palette.mode === 'dark' ? theme.palette.background.default : theme.palette.secondary.main } 0px 3px 6px -1.2px inset, ${ theme.palette.background.paper } 0px 1.8px 3.6px -1.8px inset`,
    padding: theme.spacing(1, 1, 1, 1.5),
    // transition: theme.transitions.create('all', { easing: theme.transitions.easing.easeOut, duration: theme.transitions.duration.enteringScreen }),
    transition: theme.transitions.create('all', { duration: theme.transitions.duration.enteringScreen, easing: theme.transitions.easing.easeInOut }),

    height: 40,

    '&:hover':
    {
        boxShadow: shadow(theme, 3, true),
    },
    '&:focus-within':
    {
        boxShadow: shadow(theme, 5, true),
    },

    [`& .${ inputBaseClasses.input }`]:
    {
        margin: theme.spacing(0, 1),
        '&::-webkit-search-cancel-button':
        {
            display: 'none',
            WebkitAppearance: 'none'
        }
    }
}))

interface SearchInputProps
{
    value: string
    onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

const SearchInput = ({ value, onChange }: SearchInputProps) =>
{
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(value)
    const [first, setFirst] = useState(true)

    const onChangeData = (event: ChangeEvent<HTMLInputElement>) => setData(event.target.value)

    useEffect(() =>
    {
        const load = () =>
        {
            const event = { target: { value: data, name: 'search' }} as ChangeEvent<HTMLInputElement>
            onChange(event)
            setLoading(false)
        }

        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (first) setFirst(false)
        else if (data.length === 0) load()
        else if (value !== data)
        {
            setLoading(true)
            const timer = setTimeout(load, 1000)
            return () => clearTimeout(timer)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data])

    useEffect(() =>
    {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setData(value)
    }, [value])


    const renderClearButton = () => data.length > 0 &&
        <IconButton onClick={ () => onChange(({ target: { value: '', name: 'search' } } as ChangeEvent<HTMLInputElement>)) } size='small'>
            <Close/>
        </IconButton>

    const renderLoading = () =>
        <Stack sx={{ alignItems: 'center', justifyContent: 'center', width: 34, height: 34 }}>
            { loading ? <CircularProgress size={ 18 } /> : <Search/> }
        </Stack>

    return <Input startAdornment={ renderLoading() } endAdornment={ renderClearButton() } placeholder='Tìm kiếm...' type='search' value={ data } onChange={ onChangeData }/>
}

export default SearchInput