import {Checkbox, Stack, TableCell, TableHead, TableRow, TableSortLabel, useTheme} from "@mui/material";
import type { KeyType } from "../storage/DataType.ts";
import {LockPersonTwoTone, SubtitlesTwoTone, Link, Tune} from "@mui/icons-material";

const labels: KeyType[] =
[
    { key: 'name', title: 'Tên', align: 'left', Icon: SubtitlesTwoTone },
    { key: 'updateTime', title: 'Cập nhật', align: 'center', Icon: LockPersonTwoTone },
    { key: 'createTime', title: 'Ngày tạo', align: 'center', Icon: Link },
]

const Header = () =>
{
    const theme = useTheme();
    const renderSortLabel = () => labels.map(({ key, title, align, Icon }) =>
        <TableCell align={ align } key={ key } >
            <TableSortLabel sx={{ whiteSpace: 'nowrap' }}>{ title === undefined ? <Icon/> : title }</TableSortLabel>
            {/*<TableSortLabel sx={{ whiteSpace: 'nowrap' }} active={ by === key } direction={ by === key ? order : 'asc' } onClick={ onSort(key) }>{ title === undefined ? <Icon/> : title }</TableSortLabel>*/}
        </TableCell>)

    return <TableHead>
        <TableRow>
            <TableCell padding='checkbox' align='center' >
                {/*<Tooltip title={ available.length === 0 ? 'Không thể chọn' : `Đã chọn : ${ selected.length } / ${ length }` } arrow disableInteractive>*/}
                {/*    <span>*/}
                <Checkbox/>

                {/*<Checkbox onChange={ onSelectAll } disabled={ available.length === 0 } checked={ checked } indeterminate={ indeterminate } />*/}
                    {/*</span>*/}
                {/*</Tooltip>*/}
            </TableCell>
            <TableCell height={ 42 }/>
            { renderSortLabel() }
            <TableCell padding='checkbox' sx={{ position: 'sticky', borderRadius: theme.spacing(2), background: theme.palette.background.default, right: 0, top: 0, zIndex: 3, minWidth: 41, width: 0 }}>
                <Stack sx={{ justifyContent: 'center', alignItems: 'center' }}>
                    <Tune color='warning'/>
                </Stack>
            </TableCell>
        </TableRow>
    </TableHead>
}

export default Header