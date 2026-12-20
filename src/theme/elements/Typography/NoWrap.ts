import {styled, Typography} from "@mui/material";

const NoWrap = styled(Typography)(() =>
({
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    userSelect: 'none',
}))

export default NoWrap