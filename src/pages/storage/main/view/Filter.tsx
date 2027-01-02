import {IconButton, Pagination, Stack, useTheme} from "@mui/material";
import SearchInput from "../../../../theme/components/Input/SearchInput.tsx";
import {useState} from "react";
import {Delete, FilterList} from "@mui/icons-material";
import useMediaQuery from "@mui/material/useMediaQuery";

const Filter = () =>
{
    const [search, setSearch] = useState('')
    const theme = useTheme()
    const sm = useMediaQuery(theme.breakpoints.down('md'))

    return <Stack direction={{ xs: 'column-reverse', sm: 'column-reverse', md: 'row' }} spacing={ 2 } sx={{ alignItems: 'center' }}>
        <Stack direction="row" spacing={ 2 } sx={ { flexGrow: 1, ...sm ? {  width: '100%'  } : {} }}>
            <IconButton color='error'>
                <Delete/>
            </IconButton>
            <SearchInput value={ search } onChange={ event => setSearch(event.target.value) }/>
            <IconButton color='warning'>
                <FilterList/>
            </IconButton>
        </Stack>
        <Pagination count={ 50 } shape="circular"  />

    </Stack>
}

export default Filter