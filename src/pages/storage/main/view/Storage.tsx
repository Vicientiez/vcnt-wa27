import StackedProgress from "../../../../theme/components/Progress/StackedProgress.tsx";
import {Stack} from "@mui/material";
import NoWrap from "../../../../theme/components/Typography/NoWrap.ts";

const data = [
    { label: "Images", value: 3000, color: "#9239f1" },
    { label: "Videos", value: 1500, color: "#bd34d2" },
    { label: "Documents", value: 2000, color: "#EF9713" },
    { label: "Others", value: 2500, color: "#797979" }
]

const Storage = () =>
{
    return <Stack direction={{ xs: 'column-reverse', sm: 'row' }} spacing={{ xs: 1, sm: 2 }} sx={{ alignItems: 'center' }}>
        <StackedProgress total={ 10000 } data={ data } disableHelper/>
        <NoWrap sx={{ minWidth: 240, textAlign: 'right' }}>Đã sử dụng: <b>20 GB / 100 GB</b></NoWrap>
    </Stack>

}

export default Storage