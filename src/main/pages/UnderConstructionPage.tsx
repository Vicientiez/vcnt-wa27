import {DotLottieReact} from '@lottiefiles/dotlottie-react'
import {Stack, Typography, useTheme} from "@mui/material"

const UnderConstructionPage = () =>
{
    const theme = useTheme()
    return <Stack spacing={ -15 } sx={{ alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
        <DotLottieReact src={ `/lotties/construction-${ theme.palette.mode }.lottie` } autoplay loop style={{ height: 500, width: 500 }} />

        <Stack spacing={ 3 } sx={{ alignItems: 'center' }}>
            <Stack spacing={ 1 } sx={{ alignItems: 'center' }}>
                <Typography variant='h3' sx={{ color: theme.palette.text.primary }}>TÍNH NĂNG</Typography>
                <Typography variant='h6' sx={{ color: theme.palette.text.primary }}>Đang được hoàn thiện</Typography>
                <Typography >Vui lòng chờ đợi ở bản cập nhật tiếp theo</Typography>
            </Stack>
        </Stack>
    </Stack>
}

export default UnderConstructionPage